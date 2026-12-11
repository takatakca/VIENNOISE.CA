import { describe, expect, it } from "vitest";
import { getBrand } from "@/config/brands";
import { NDG_LOCATION_ID } from "@/config/locations";
import { canAddCartLine, newLine } from "@/lib/cart";
import { brandItems } from "../facts";
import { pastrySize } from "../pastry-formats";
import { reconcileWebCart, webCartItem } from "../web-cart";

describe("Viennoise cart by order mode", () => {
  it("reprices each allowed format from the original catalogue on every mode switch", () => {
    const products = brandItems(getBrand("viennoise"));
    expect(products).toHaveLength(10);
    for (const product of products) {
      const size = pastrySize(product)!;
      for (const choice of size.choices) {
        const selections = { [size.id]: choice.id, RTF1T0AZ71C4M: "extra-coulis-fraise" };
        const raw = webCartItem(product.id)!;
        expect(canAddCartLine(raw, 2, selections, NDG_LOCATION_ID)).toBe(true);
        const old = newLine(raw, 2, "À part", selections);
        // Expected totals include a fixed $1.46 extra in either mode.
        const [pickup, delivery] =
          choice.id === "gateau-complet"
            ? [69.25, 72.2]
            : raw.price === 8.25
              ? [10.95, 11.36]
              : [10.65, 11.05];
        const restored = reconcileWebCart([old], "pickup", NDG_LOCATION_ID);
        expect(restored).toEqual({
          lines: [{ ...old, unitPrice: pickup }],
          removed: 0,
          updated: 1,
        });
        const switched = reconcileWebCart(restored.lines, "delivery", NDG_LOCATION_ID);
        expect(switched.lines).toEqual([{ ...old, unitPrice: delivery }]);
        expect(reconcileWebCart(switched.lines, "delivery", NDG_LOCATION_ID).updated).toBe(0);
        expect(reconcileWebCart(switched.lines, "pickup", NDG_LOCATION_ID)).toEqual(restored);
        const added = newLine(webCartItem(product.id, "delivery")!, 2, "À part", selections);
        expect(added.unitPrice).toBe(delivery);
        expect(newLine(webCartItem(product.id)!, 2, "", selections).unitPrice).toBe(old.unitPrice);
      }
    }
  });

  it.each(["pickup", "delivery"] as const)("keeps stale or foreign lines out of %s", (mode) => {
    const item = webCartItem("cheesecake-pistache", mode)!;
    const obsolete = newLine(item, 1, "", { "78WHGYVS6KC46": "gateau-complet" });
    expect(webCartItem("cheesecake-oreo", mode)).toBeNull();
    expect(reconcileWebCart([obsolete], mode, NDG_LOCATION_ID)).toEqual({
      lines: [],
      removed: 1,
      updated: 0,
    });
  });
});
