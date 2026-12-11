import { afterEach, describe, expect, it, vi } from "vitest";
import { bmoMissing } from "@/lib/payments/bmo/config.server";
import {
  siteBaseUrl,
  cloverCheckoutConfigured,
} from "@/lib/integration/providers/clover/config.server";
import { interacRequestsEnabled } from "@/lib/payments/interac-config.server";
import { takatakAuthConfigured } from "../takatak-auth.server";
import { returnOriginReady, storefrontRedirect } from "@/lib/brand/public-origin.server";

afterEach(() => vi.unstubAllEnvs());

describe("Viennoise customer return origins", () => {
  it.each([
    "https://pppmtl.com",
    "https://viennoise.ca@pppmtl.com",
    "https://viennoise.ca.example.org",
    "https://viennoise.ca:444",
    "https://viennoise.ca/elsewhere",
    "https://viennoise.ca?next=bad",
    "http://viennoise.ca",
  ])("rejects foreign or malformed return settings (%s)", (value) => {
    vi.stubEnv("CLOVER_ENV", "sandbox");
    vi.stubEnv("CLOVER_MERCHANT_ID", "test-merchant");
    vi.stubEnv("CLOVER_ECOMM_PRIVATE_KEY", "test-checkout");
    vi.stubEnv("CLOVER_WEBHOOK_SECRET", "test-webhook");
    vi.stubEnv("INTERAC_REQUESTS_ENABLED", "true");
    vi.stubEnv("PPP_ORDER_ACCESS_SECRET", "x".repeat(40));
    vi.stubEnv("TAKATAK_OAUTH_CLIENT_ID", "test-client");
    vi.stubEnv("TAKATAK_OAUTH_CLIENT_SECRET", "test-secret");
    vi.stubEnv("PUBLIC_SITE_URL", "");
    expect(cloverCheckoutConfigured("loc-ndg-somerled")).toBe(true);
    expect(takatakAuthConfigured()).toBe(true);
    expect(interacRequestsEnabled()).toBe(true);
    vi.stubEnv("PUBLIC_SITE_URL", value);
    expect(cloverCheckoutConfigured("loc-ndg-somerled")).toBe(false);
    expect(takatakAuthConfigured()).toBe(false);
    expect(interacRequestsEnabled()).toBe(false);
    expect(bmoMissing()).toContain("PUBLIC_SITE_URL");
  });

  it("allows explicit sandbox previews but never for live Clover", () => {
    vi.stubEnv("PUBLIC_SITE_URL", "https://preview.viennoise.ca");
    vi.stubEnv("CLOVER_ENV", "sandbox");
    expect(siteBaseUrl()).toBe("https://preview.viennoise.ca");
    vi.stubEnv("CLOVER_ENV", "production");
    expect(returnOriginReady()).toBe(false);
    vi.stubEnv("PUBLIC_SITE_URL", "http://localhost:3000");
    vi.stubEnv("NODE_ENV", "development");
    expect(returnOriginReady(true)).toBe(true);
    vi.stubEnv("NODE_ENV", "production");
    expect(returnOriginReady(true)).toBe(false);
  });

  it("moves www navigation to the canonical origin before setting cookies", () => {
    const headers = { accept: "text/html", "x-forwarded-host": "www.viennoise.ca:443" };
    for (const path of [
      "/checkout?payment=failed",
      "/auth/takatak/start?next=%2Fcheckout",
      "//example.org",
    ]) {
      const redirect = storefrontRedirect(new Request("http://localhost" + path, { headers }));
      expect(redirect?.status).toBe(308);
      expect(redirect?.headers.get("location")).toBe("https://viennoise.ca" + path);
      expect(redirect?.headers.get("cache-control")).toBe("no-store");
    }
    for (const path of ["/healthz", "/api/public/webhooks/clover"]) {
      expect(
        storefrontRedirect(new Request("https://www.viennoise.ca" + path, { headers })),
      ).toBeNull();
    }
    expect(
      storefrontRedirect(
        new Request("https://www.viennoise.ca/checkout", { headers, method: "POST" }),
      ),
    ).toBeNull();
    expect(
      storefrontRedirect(
        new Request("https://viennoise.ca/", { headers: { accept: "text/html" } }),
      ),
    ).toBeNull();
  });
});
