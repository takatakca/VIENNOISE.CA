import { afterEach, describe, expect, it, vi } from "vitest";
import { durableOrderStoreConfigured, pppDatabasePool, pppTenantId } from "../database.server";

describe("Viennoise deployment tenant", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("defaults to viennoise and trims the configured tenant", () => {
    vi.stubEnv("NODE_ENV", "production");
    for (const value of [undefined, "", "  ", " viennoise "]) {
      vi.stubEnv("PPP_TENANT_ID", value);
      expect(pppTenantId()).toBe("viennoise");
    }
  });

  it("rejects a copied or test tenant before using a production pool", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("DATABASE_URL", "postgres://invalid.invalid/test");
    for (const value of ["pppmtl", " ppp ", "mythos", "test_1", "other_2"]) {
      vi.stubEnv("PPP_TENANT_ID", value);
      expect(pppTenantId).toThrow("PPP_TENANT_ID");
      expect(durableOrderStoreConfigured).toThrow("PPP_TENANT_ID");
      await expect(pppDatabasePool()).rejects.toThrow("PPP_TENANT_ID");
    }
  });

  it("allows isolated fixture IDs only in test mode and never the legacy tenant", () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("DATABASE_URL", "");
    expect(durableOrderStoreConfigured()).toBe(false);
    for (const id of ["test_abcdef-012", "test_other_tenant", "other_789"]) {
      vi.stubEnv("PPP_TENANT_ID", id);
      expect(pppTenantId()).toBe(id);
    }
    vi.stubEnv("PPP_TENANT_ID", "pppmtl");
    expect(pppTenantId).toThrow("PPP_TENANT_ID");
  });
});
