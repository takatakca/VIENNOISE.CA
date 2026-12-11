import { strict as assert } from "node:assert";
import { test } from "node:test";
import { auditPublic, ORIGINS, PATHS } from "./audit-viennoise-public.mjs";

const sha = "a1f2ca48f2899df9dd3641006b534a30f716c3d2";
function mockSite({ holding = false, commit = sha, offline = false, missing = null } = {}) {
  const calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url, options });
    if (offline) throw new Error("DNS not available");
    const path = new URL(url).pathname;
    const status =
      missing === path || (holding && path !== "/") ? 404 : 200;
    const body =
      path === "/"
        ? holding
          ? "Notre nouveau site arrive bientôt"
          : "<!doctype html><title>La Viennoise</title>"
        : path === "/healthz"
          ? JSON.stringify({ service: "viennoise", status: "ok", commit })
          : "ok";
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

test("network failures never masquerade as a green production audit", async () => {
  const out = await auditPublic({ fetchImpl: mockSite({ offline: true }).fetchImpl });
  assert.deepEqual(
    out.hosts.map((x) => x.state),
    ["unreachable", "unreachable"],
  );
  assert.equal(out.hosts[0].routes["/"].error, "Error: DNS not available");
  await assert.rejects(() => auditPublic({ expectedSha: "not-sha" }), /expected-sha/);
});
