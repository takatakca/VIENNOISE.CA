/**
 * Read-only public evidence for both Viennoise hosts.
 * This is NOT a go-live certification: the strict release verifier still needs
 * the exact build SHA and a merchant-safe staging test before publication.
 * No secrets, cookies, POST requests, payments or customer data are read.
 */
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";

export const ORIGINS = ["https://viennoise.ca", "https://www.viennoise.ca"];
export const PATHS = [
  "/",
  "/healthz",
  "/menu",
  "/robots.txt",
  "/sitemap.xml",
  "/api/mobile/v1/catalog",
];
const HOLDING_MARKER = "Notre nouveau site arrive bientôt";

function shortError(error) {
  return error instanceof Error
    ? (error.name + ": " + error.message).slice(0, 240)
    : "Unknown fetch error";
}

async function check(url, fetchImpl) {
  try {
    const response = await fetchImpl(url, {
      method: "GET",
      redirect: "manual",
      cache: "no-store",
      headers: { accept: "*/*", "cache-control": "no-cache" },
      signal: AbortSignal.timeout(12000),
    });
    const body = await response.text();
    return {
      status: response.status,
      location: response.headers.get("location"),
      robots: response.headers.get("x-robots-tag"),
      bytes: Buffer.byteLength(body),
      sha256: createHash("sha256").update(body).digest("hex"),
      holding: body.includes(HOLDING_MARKER),
      // Only the expected health object is parsed; other page bodies stay private.
      health: url.endsWith("/healthz") ? parseHealth(body) : undefined,
      catalog: url.endsWith("/api/mobile/v1/catalog") ? parseCatalog(body) : undefined,
    };
  } catch (error) {
    return { error: shortError(error) };
  }
}

function parseHealth(body) {
  try {
    const data = JSON.parse(body);
    if (typeof data !== "object" || data === null) return null;
    return {
      service: typeof data.service === "string" ? data.service : null,
      status: typeof data.status === "string" ? data.status : null,
      commit: typeof data.commit === "string" ? data.commit : null,
    };
  } catch {
    return null;
  }
}

function parseCatalog(body) {
  try {
    const data = JSON.parse(body);
    if (typeof data !== "object" || data === null) return null;
    return {
      brand_ids: Array.isArray(data.brands)
        ? data.brands.map((b) => b?.id ?? null)
        : null,
      location_ids: Array.isArray(data.locations)
        ? data.locations.map((l) => l?.id ?? null)
        : null,
      kitchen_ids: Array.isArray(data.kitchens)
        ? data.kitchens.map((k) => k?.id ?? null)
        : null,
      item_count: Array.isArray(data.items) ? data.items.length : null,
      category_count: Array.isArray(data.categories) ? data.categories.length : null,
    };
  } catch {
    return null;
  }
}

export function classify(routes, expectedSha = null) {
  const home = routes["/"];
  const health = routes["/healthz"];
  if (home?.holding && home?.status === 200) return "holding_page";
  if (PATHS.every((path) => routes[path]?.error)) return "unreachable";
  if (health?.status !== 200 || health.health?.status !== "ok") {
    return "application_unverified";
  }
  if (health.health.service !== "viennoise") return "wrong_service";
  if (!/^[0-9a-f]{40}$/.test(health.health.commit ?? "")) return "invalid_build_sha";
  if (expectedSha && health.health.commit !== expectedSha) return "wrong_build_sha";
  if (!PATHS.every((path) => routes[path]?.status === 200)) return "incomplete_routes";
  const catalog = routes["/api/mobile/v1/catalog"]?.catalog;
  if (
    !catalog ||
    catalog.brand_ids?.length !== 1 ||
    catalog.brand_ids[0] !== "viennoise" ||
    catalog.location_ids?.length !== 1 ||
    catalog.location_ids[0] !== "loc-ndg-somerled" ||
    catalog.kitchen_ids?.length !== 2 ||
    !catalog.kitchen_ids.includes("ndg") ||
    !catalog.kitchen_ids.includes("st-leonard") ||
    catalog.item_count !== 10
  ) {
    return "wrong_catalog";
  }
  return expectedSha ? "candidate_build_matched" : "candidate_without_expected_sha";
}

export async function auditPublic({
  expectedSha = null,
  fetchImpl = fetch,
  checkedAt = new Date(),
} = {}) {
  if (expectedSha !== null && !/^[0-9a-f]{40}$/.test(expectedSha)) {
    throw new Error("--expected-sha must be a 40-character lowercase Git SHA");
  }
  const hosts = [];
  for (const origin of ORIGINS) {
    const entries = await Promise.all(
      PATHS.map(async (path) => [path, await check(origin + path, fetchImpl)]),
    );
    const routes = Object.fromEntries(entries);
    hosts.push({ origin, state: classify(routes, expectedSha), routes });
  }
  return {
    checked_at_utc: checkedAt.toISOString(),
    read_only: true,
    expected_sha: expectedSha,
    hosts,
    production_certified: false,
    next_gate:
      "After owner/hosting approval, run node scripts/verify-viennoise.mjs --live <deployed-40-char-SHA> and merchant-safe staging checks.",
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const argv = process.argv.slice(2);
    if (argv.length !== 0 && (argv.length !== 2 || argv[0] !== "--expected-sha")) {
      throw new Error(
        "Usage: node scripts/audit-viennoise-public.mjs [--expected-sha <40-character SHA>]",
      );
    }
    const evidence = await auditPublic({ expectedSha: argv[1] ?? null });
    console.log(JSON.stringify(evidence, null, 2));
    // A holding page is deliberately NOT an accepted release.
    if (!evidence.hosts.every((host) => host.state.startsWith("candidate_"))) process.exitCode = 2;
  } catch (error) {
    console.error(shortError(error));
    process.exitCode = 1;
  }
}
