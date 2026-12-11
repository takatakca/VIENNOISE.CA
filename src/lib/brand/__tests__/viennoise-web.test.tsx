import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ViennoiseOffer } from "@/components/franchise/viennoise-offer";
import { getBrand } from "@/config/brands";
import { brandItems, brandFaq, llmsTxt } from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";
import { customCakeTerms } from "@/lib/brand/viennoise";
import { isPppOnlyPath } from "@/lib/brand/page-guard";
import { pastryPrices, pastrySize } from "@/lib/brand/pastry-formats";
import { webFormatCents } from "@/lib/brand/channel-prices";
import { cloverSlotFor, cloverSnapshot } from "@/data/clover/overlay";
import { priceCloverCart } from "@/lib/integration/providers/clover/checkout";
import { unitPriceFor } from "@/lib/cart";

const brand = getBrand("viennoise");
describe("Viennoise offer and custom orders", () => {
  it("only opens this exact offer route on the adapted franchise", () => {
    expect(isPppOnlyPath("/offers/", "viennoise")).toBe(false);
    expect(isPppOnlyPath("/offers", "ooeuf")).toBe(true);
    expect(isPppOnlyPath("/offers/pizza", "viennoise")).toBe(true);
    expect(isPppOnlyPath("/rewards", "viennoise")).toBe(true);
    expect(llmsTxt(brand)).toContain("https://viennoise.ca/offers");
    expect(JSON.stringify(brandJsonLd(brand))).toContain(customCakeTerms.fr);
  });
  it.each(["fr", "en"] as const)("renders only verified information in %s", (lang) => {
    const page = renderToStaticMarkup(<ViennoiseOffer lang={lang} />);
    expect(page).toContain("Too Good To Go");
    expect(page).toContain("id1060683933");
    expect(page).toContain("com.app.tgtg");
    expect(page).toContain('href="tel:+14509994999"');
    expect(page).toContain(lang === "fr" ? "Si un panier" : "If a bag");
    expect(page).not.toMatch(/PPP|\d+\s?%|\$|<form|6284|clover\.com/);
    const faq = brandFaq(brand, lang);
    expect(faq.some((entry) => entry.a.includes(customCakeTerms[lang]))).toBe(true);
    expect(customCakeTerms[lang]).toMatch(/48.+50 ?%/);
    expect(faq.some((entry) => entry.q.includes(lang === "fr" ? "allergènes" : "allergens"))).toBe(
      true,
    );
  });
});

describe("Viennoise web prices", () => {
  it.each(["pickup", "delivery"] as const)(
    "matches %s from the card to the payment quote",
    (mode) => {
      let count = 0;
      const menu = brandItems(brand, undefined, mode);
      expect(menu).toHaveLength(10);
      for (const item of menu) {
        const group = pastrySize(item)!;
        const prices = pastryPrices(item);
        const cheesecake = group.id === "78WHGYVS6KC46";
        const expected =
          mode === "delivery"
            ? cheesecake
              ? [990]
              : [959, 7074]
            : cheesecake
              ? [949]
              : [919, 6779];
        expect(prices.map((p) => Math.round(p.price * 100))).toEqual(expected);
        for (const [i, format] of prices.entries()) {
          count++;
          for (const extra of [false, true]) {
            const selections: Record<string, string> = { [group.id]: format.id };
            if (extra) selections["RTF1T0AZ71C4M"] = "extra-coulis-fraise";
            const cents = expected[i]! + (extra ? 146 : 0);
            expect(Math.round(unitPriceFor(item, selections)! * 100)).toBe(cents);
            expect(
              priceCloverCart(
                [{ siteItemId: item.id, quantity: 3, selections, notes: "" }],
                cloverSnapshot,
                cloverSlotFor,
                mode,
              ),
            ).toMatchObject({ ok: true, subtotal: 3 * cents });
          }
        }
      }
      expect(count).toBe(18);
      expect(brandItems(brand)[0]?.price).toBe(7.99);
      expect(webFormatCents("CN917JJCM514Y", 6000, mode)).toBe(mode === "pickup" ? 6900 : 7200);
      expect(webFormatCents("not-a-viennoise-item", 799, mode)).toBe(799);
    },
  );
});
