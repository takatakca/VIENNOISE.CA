import { describe, expect, it } from "vitest";
import { getBrand } from "@/config/brands";
import { cloverSlotFor, cloverSnapshot } from "@/data/clover/overlay";
import { canAddCartLine, reconcileSavedCart, unitPriceFor } from "@/lib/cart";
import { brandItems, llmsTxt } from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";
import { pastryPrices, pastrySize } from "@/lib/brand/pastry-formats";
import { priceCloverCart } from "@/lib/integration/providers/clover/checkout";

const brand = getBrand("viennoise");
const products = brandItems(brand);
const cheesecake = "78WHGYVS6KC46";
const whole = { [cheesecake]: "gateau-complet" };
const slice = { [cheesecake]: "1-mcx" };

describe("Viennoise pickup sizes, v3 and the Clover price check", () => {
  it("keeps the eight cake prices and both portion prices in sync through checkout", () => {
    expect(products).toHaveLength(10);
    for (const product of products) {
      const group = pastrySize(product)!;
      const isCheesecake = group.id === cheesecake;
      const prices = pastryPrices(product);
      expect(prices.map((p) => p.price)).toEqual(isCheesecake ? [8.25] : [7.99, 58.95]);
      for (const choice of prices) {
        const selections = { [group.id]: choice.id };
        expect(canAddCartLine(product, 2, selections)).toBe(true);
        expect(unitPriceFor(product, selections)).toBe(choice.price);
        expect(
          priceCloverCart(
            [{ siteItemId: product.id, quantity: 2, selections, notes: "" }],
            cloverSnapshot,
            cloverSlotFor,
          ),
        ).toMatchObject({ ok: true, subtotal: Math.round(choice.price * 200) });
      }
    }
  });
  it("rejects stale or absent formats for all eight cakes without changing valid slice prices", () => {
    const cake = "VGCWJKAKCS26T";
    const cakes = products.filter((item) => pastrySize(item)?.id === cake);
    expect(cakes).toHaveLength(8);
    for (const item of cakes) {
      const inventory = structuredClone(cloverSnapshot);
      const product = inventory.items.find((p) => p.id === item.cloverItemId)!;
      const price = (selections: Record<string, string>) =>
        priceCloverCart(
          [{ siteItemId: item.id, quantity: 1, notes: "", selections }],
          inventory,
          cloverSlotFor,
        );
      const piece = { [cake]: "1-mcx" };
      const entire = { [cake]: "gateau-complet" };
      product.price = 800;
      expect(price(piece)).toMatchObject({ ok: false, code: "menu_changed" });
      expect(price(entire).ok).toBe(false);
      expect(price({}).ok).toBe(false);
      product.price = 799;
      const size = inventory.modifierGroups.find((g) => g.id === cake)!;
      size.modifiers.find((m) => m.slug === "gateau-complet")!.price += 1;
      expect(price(entire).ok).toBe(false);
      expect(price(piece)).toMatchObject({ ok: true, subtotal: 799 });
      expect(price({ ...piece, RTF1T0AZ71C4M: "extra-coulis-fraise" })).toMatchObject({
        ok: true,
        subtotal: 945,
      });
      size.min = 0;
      expect(price({}).ok).toBe(false);
      expect(price(piece).ok).toBe(false);
      product.modifierGroupIds = product.modifierGroupIds.filter((id) => id !== cake);
      expect(price({}).ok).toBe(false);
      expect(price(entire).ok).toBe(false);
    }
  });
  it.each(["cheesecake-amaretto", "cheesecake-pistache"])(
    "protects %s from stale prices, missing sizes and stale carts",
    (id) => {
      const item = products.find((p) => p.id === id)!;
      const price = (selections: Record<string, string>, inventory = cloverSnapshot) =>
        priceCloverCart(
          [{ siteItemId: id, quantity: 1, selections, notes: "" }],
          inventory,
          cloverSlotFor,
        );
      expect(canAddCartLine(item, 1, whole)).toBe(false);
      expect(price(whole)).toMatchObject({ ok: false, code: "menu_changed" });
      expect(price(slice)).toMatchObject({ ok: true, subtotal: 825 });
      expect(price({ ...slice, RTF1T0AZ71C4M: "extra-coulis-fraise" })).toMatchObject({
        ok: true,
        subtotal: 971,
      });
      expect(
        reconcileSavedCart(
          [
            {
              lineId: "old",
              itemId: id,
              quantity: 1,
              selections: whole,
              instructions: "",
              unitPrice: 66.58,
            },
          ],
          () => item,
          null,
        ),
      ).toMatchObject({ removed: 1, lines: [] });
      const inventory = structuredClone(cloverSnapshot);
      const option = inventory.modifierGroups
        .find((g) => g.id === cheesecake)!
        .modifiers.find((m) => m.id === "HMFQK4T7NH4E2")!;
      option.price = 5175;
      expect(price(whole, inventory)).toMatchObject({ ok: true, subtotal: 6000 });
      expect(price({ ...whole, "4ACY1YPZQNT1G": "chandelles" }, inventory)).toMatchObject({
        ok: true,
        subtotal: 6500,
      });
      option.price = 5176;
      expect(price(whole, inventory).ok).toBe(false);
      inventory.modifierGroups = inventory.modifierGroups.filter((g) => g.id !== cheesecake);
      expect(price({}, inventory).ok).toBe(false);
      expect(price(whole, inventory).ok).toBe(false);
    },
  );
  it("identifies the price per slice in both public indexes and does not promote a mismatched whole", () => {
    const text = llmsTxt(brand);
    const graph = JSON.stringify(brandJsonLd(brand));
    expect(text).toContain("Une pointe 8,25 $");
    expect(text).toContain("Gâteau entier 58,95 $");
    expect(graph.match(/"name":"Une pointe","price":"8.25"/g)).toHaveLength(2);
    expect(graph.match(/"name":"Gâteau entier","price":"58.95"/g)).toHaveLength(8);
    expect(graph).not.toContain("66.58");
    expect(text).not.toContain("66,58");
  });
});
