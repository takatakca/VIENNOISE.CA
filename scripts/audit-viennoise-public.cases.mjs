import { strict as assert } from "node:assert";
import { test } from "node:test";
import { auditPublic, ORIGINS, PATHS } from "./audit-viennoise-public.mjs";

const sha = "a1f2ca48f2899df9dd3641006b534a30f716c3d2";
function mockSite({
  holding = false,
  commit = sha,
  offline = false,
  missing = null,
  service = "viennoise",
  multiBrand = false,
} = {}) {
  const calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url, options });
    if (offline) throw new Error("DNS not available");
    const path = new URL(url).pathname;
    const status = missing === path || (holding && path !== "/") ? 404 : 200;
    let body = "ok";
    if (path === "/") {
      body = holding
        ? "Notre nouveau site arrive bientôt"
        : "<!doctype html><title>La Viennoise</title>";
    } else if (path === "/healthz") {
      body = JSON.stringify({ service, status: "ok", commit });
    } else if (path === "/api/mobile/v1/catalog") {
      body = JSON.stringify({
        brands: multiBrand
          ? [{ id: "bmbd" }, { id: "viennoise" }]
          : [{ id: "viennoise" }],
        locations: [{ id: multiBrand ? "loc-bmbd" : "loc-ndg-somerled" }],
        kitchens: [{ id: "ndg" }, { id: "st-leonard" }],
        items: Array.from({ length: multiBrand ? 193 : 10 }, (_, i) => ({
          id: "item-" + i,
        })),
        categories: [{ id: "desserts" }],
      });
    }
    return new Response(status === 200 ? body : "Not found", { status });
  };
  return { calls, fetchImpl };
}

test("holding pages are evidence, never proof of a deployed application", async () => {
  const m = mockSite({ holding: true });
  const out = await auditPublic({
    fetchImpl: m.fetchImpl,
    checkedAt: new Date("2026-12-11T05:22:00Z"),
  });
  assert.deepEqual(
    out.hosts.map((x) => x.state),
    ["holding_page", "holding_page"],
  );
  assert.equal(out.production_certified, false);
  assert.equal(out.hosts[0].routes["/"].sha256, out.hosts[1].routes["/"].sha256);
  assert.equal(out.checked_at_utc, "2026-12-11T05:22:00.000Z");
  assert.equal(m.calls.length, ORIGINS.length * PATHS.length);
  for (const call of m.calls) {
    assert.equal(call.options.method, "GET");
    assert.equal(call.options.redirect, "manual");
    assert.equal(call.options.cache, "no-store");
  }
});

test("healthy SHA-matched application is only a candidate pending strict verification", async () => {
  const m = mockSite();
  const out = await auditPublic({ expectedSha: sha, fetchImpl: m.fetchImpl });
  assert.deepEqual(
    out.hosts.map((x) => x.state),
    ["candidate_build_matched", "candidate_build_matched"],
  );
  assert.equal(out.production_certified, false);
});

test("mismatched build and missing route block readiness", async () => {
  const wrong = await auditPublic({
    expectedSha: sha,
    fetchImpl: mockSite({ commit: "f".repeat(40) }).fetchImpl,
  });
  assert.deepEqual(
    wrong.hosts.map((x) => x.state),
    ["wrong_build_sha", "wrong_build_sha"],
  );
  const missing = await auditPublic({
    expectedSha: sha,
    fetchImpl: mockSite({ missing: "/menu" }).fetchImpl,
  });
  assert.deepEqual(
    missing.hosts.map((x) => x.state),
    ["incomplete_routes", "incomplete_routes"],
  );
});

test("a healthy BMBD service is never accepted as a Viennoise candidate", async () => {
  const out = await auditPublic({
    expectedSha: sha,
    fetchImpl: mockSite({ service: "bmbd", multiBrand: true }).fetchImpl,
  });
  assert.deepEqual(
    out.hosts.map((x) => x.state),
    ["wrong_service", "wrong_service"],
  );
  assert.equal(out.hosts[0].routes["/healthz"].health.service, "bmbd");
  assert.equal(out.production_certified, false);
});

test("a multi-brand catalog is rejected even with a matching Viennoise SHA", async () => {
  const out = await auditPublic({
    expectedSha: sha,
    fetchImpl: mockSite({ multiBrand: true }).fetchImpl,
  });
  assert.deepEqual(
    out.hosts.map((x) => x.state),
    ["wrong_catalog", "wrong_catalog"],
  );
  assert.equal(out.hosts[0].routes["/api/mobile/v1/catalog"].catalog.item_count, 193);
  assert.equal(out.production_certified, false);
});

test("network failures never masquerade as a green production audit", async () => {
  const out = await auditPublic({ fetchImpl: mockSite({ offline: true }).fetchImpl });
  assert.deepEqual(
    out.hosts.map((x) => x.state),
    ["unreachable", "unreachable"],
  );
  assert.equal(out.hosts[0].routes["/"].error, "Error: DNS not available");
  await assert.rejects(() => auditPublic({ expectedSha: "not-sha" }), /expected-sha/);
});
