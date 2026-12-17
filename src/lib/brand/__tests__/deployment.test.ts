import { afterEach, describe, expect, it, vi } from "vitest";
import { siteBaseUrl } from "@/lib/integration/providers/clover/config.server";
import { pppTenantId } from "@/lib/orders/database.server";
import { bmoRedirectUri } from "@/lib/payments/bmo/oauth.server";
import { takatakRedirectUri } from "@/lib/security/takatak-auth.server";

afterEach(() => vi.unstubAllEnvs());

describe("Viennoise deployment isolation", () => {
  it("keeps checkout, sign-in and BMO on the dedicated site without environment overrides", () => {
    vi.stubEnv("PUBLIC_SITE_URL", "");
    expect(siteBaseUrl()).toBe("https://viennoise.ca");
    expect(takatakRedirectUri()).toBe("https://viennoise.ca/auth/takatak/callback");
    expect(bmoRedirectUri()).toBe("https://viennoise.ca/auth/bmo/callback");
    vi.stubEnv("PUBLIC_SITE_URL", "https://www.viennoise.ca/");
    expect(siteBaseUrl()).toBe("https://www.viennoise.ca");
    vi.stubEnv("PUBLIC_SITE_URL", "https://preview.viennoise.ca");
    expect(takatakRedirectUri()).toBe("https://preview.viennoise.ca/auth/takatak/callback");
  });
  it.each([
    "https://pppmtl.com",
    "https://viennoise.ca.example.org",
    "https://evil.example@viennoise.ca",
    "https://viennoise.ca/other",
    "https://viennoise.ca/?next=other",
    "http://viennoise.ca",
    "http://localhost:3000",
  ])("rejects an invalid production origin %s", (origin) => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("PUBLIC_SITE_URL", origin);
    expect(siteBaseUrl).toThrow();
    expect(takatakRedirectUri).toThrow();
    expect(bmoRedirectUri).toThrow();
  });
  it("defaults to its own order namespace and refuses the inherited tenant", () => {
    vi.stubEnv("PPP_TENANT_ID", " ");
    expect(pppTenantId()).toBe("viennoise");
    vi.stubEnv("PPP_TENANT_ID", " pppmtl ");
    expect(pppTenantId).toThrow();
    vi.stubEnv("PPP_TENANT_ID", "viennoise-stage");
    expect(pppTenantId()).toBe("viennoise-stage");
  });
});
