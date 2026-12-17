import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { BrandProvider } from "@/context/brand";
import { getBrand } from "@/config/brands";
import { ItemSheet } from "@/components/order/item-sheet";
import { brandItems } from "@/lib/brand/facts";

const ui = vi.hoisted(() => ({ lang: "fr" }));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    lang: ui.lang,
    t: (en: string, fr: string) => (ui.lang === "fr" ? fr : en),
    isFavourite: () => false,
    locationId: null,
  }),
}));

describe("Viennoise customer sheets", () => {
  it.each(["fr", "en"])("names each format and shows the full price in %s", (lang) => {
    ui.lang = lang;
    const products = brandItems(getBrand("viennoise"));
    expect(products).toHaveLength(10);
    for (const product of products) {
      const cheesecake = product.id.startsWith("cheesecake-");
      const html = renderToStaticMarkup(
        <BrandProvider brandId="viennoise">
          <ItemSheet item={product} onClose={() => {}} />
        </BrandProvider>,
      );
      expect(html).toContain(lang === "fr" ? "Une pointe" : "One slice");
      expect(html).toContain(lang === "fr" ? "Choisissez un format" : "Choose Size");
      expect(html).toContain('aria-disabled="true"');
      expect(html).toContain(product.image);
      if (cheesecake) {
        expect(html).toContain(lang === "fr" ? "8,25 $" : "$8.25");
        expect(html).not.toContain("58.33");
        expect(html).not.toContain("66.58");
        expect(html).not.toContain("66,58");
        expect(html).toContain('href="tel:+14509994999"');
        expect(html).toContain(lang === "fr" ? "prix en ligne" : "online price");
      } else {
        expect(html).toContain(lang === "fr" ? "Gâteau entier" : "Whole cake");
        expect(html).toContain(lang === "fr" ? "58,95 $" : "$58.95");
        expect(html).not.toContain("50.96");
      }
    }
  });
});
