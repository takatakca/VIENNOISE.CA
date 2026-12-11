import { describe, expect, it } from "vitest";
import { isPppOnlyPath } from "../page-guard";

describe("page guard (PPP-only pages)", () => {
  it("blocks the pages still written for PPP", () => {
    for (const p of ["/offers", "/rewards/", "/account/sign-in", "/Offers"])
      expect(isPppOnlyPath(p), p).toBe(true);
  });
  it("keeps the home, brand pages, order flow and machine routes open", () => {
    for (const p of [
      "/",
      "/marques",
      "/marques/viennoise",
      "/order",
      "/checkout",
      "/healthz",
      "/robots.txt",
      "/sitemap.xml",
      "/llms.txt",
    ])
      expect(isPppOnlyPath(p), p).toBe(false);
  });
  it("does not match look-alike prefixes", () => {
    expect(isPppOnlyPath("/menus-gateaux")).toBe(false);
    // /menu is adapted: it serves the brand's own menu on a franchise domain.
    expect(isPppOnlyPath("/menu")).toBe(false);
    expect(isPppOnlyPath("/contact")).toBe(false);
    expect(isPppOnlyPath("/order")).toBe(false);
    expect(isPppOnlyPath("/checkout")).toBe(false);
  });
});

import { BRANDS, getBrand, kitchenFor } from "@/config/brands";
import { brandJsonLd } from "@/lib/brand/schema";
import { llmsTxt, brandSeo } from "@/lib/brand/facts";

describe("hours: 16:00–03:00 is PPP NDG only (COMPANY-INFORMATION.md)", () => {
  it("gives PPP NDG 16:00–03:00 and every other brand at NDG 11:00–23:00", () => {
    expect(kitchenFor(getBrand("ppp"), "ndg").hours).toEqual({ opens: "16:00", closes: "03:00" });
    for (const b of BRANDS.filter((x) => x.id !== "ppp"))
      expect(kitchenFor(b, "ndg").hours, b.id).toEqual({ opens: "11:00", closes: "23:00" });
  });
  it("keeps Hochelaga unpublished and Saint-Léonard 11:00–23:00 for everyone", () => {
    for (const b of BRANDS) {
      expect(kitchenFor(b, "hochelaga").hours).toBeNull();
      expect(kitchenFor(b, "st-leonard").hours).toEqual({ opens: "11:00", closes: "23:00" });
    }
  });
  it("Viennoise pages never say it is open late or until 3 h", () => {
    const v = getBrand("viennoise");
    const text = JSON.stringify(brandJsonLd(v)) + llmsTxt(v) + JSON.stringify(brandSeo(v));
    expect(text).not.toMatch(/ouvert tard|open late|"03:00"|(^|\D)3 h/);
    expect(text).toContain("23:00");
  });
});

describe("FAQ de la marque (tire de l'analyse du concurrent)", () => {
  it("n'utilise que les donnees approuvees de la Viennoise", async () => {
    const { brandFaq } = await import("../facts");
    const { getBrand } = await import("@/config/brands");
    const faq = brandFaq(getBrand("viennoise"), "fr");
    const text = JSON.stringify(faq);
    expect(text).toContain("450) 999-4999");
    expect(text).toContain("6280 Av Somerled");
    expect(text).toContain("5839 Rue Jean-Talon E");
    expect(text).toContain("11 h à 23 h");
    expect(text).not.toMatch(/PPP|boisson|(^|[^0-9])3 h|O.Crêpe|6284/);
  });
});
