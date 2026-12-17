import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getBrand } from "@/config/brands";
import { NDG_LOCATION_ID } from "@/config/locations";
import { brandItems } from "@/lib/brand/facts";
import { pastrySize } from "@/lib/brand/pastry-formats";
import { webCartItem } from "@/lib/brand/web-cart";
import { reconcileSavedCart } from "@/lib/cart";
import { validateOrder, validateWebOrder, type CheckoutRequest } from "../order-service";

function line(itemId: string, selections: Record<string, string> = {}) {
  return { itemId, quantity: 1, notes: "", selections };
}

function pickup(...lines: CheckoutRequest["lines"]): CheckoutRequest {
  return {
    locationId: NDG_LOCATION_ID,
    orderType: "PICKUP",
    lines,
    customer: {
      customerId: null,
      takatakCustomerId: null,
      name: "Test",
      phone: "5145550100",
      email: null,
      isGuest: true,
    },
    deliveryAddress: null,
    notes: "",
  };
}

const slice = line("cheesecake-pistache", { "78WHGYVS6KC46": "1-mcx" });
const otherWhole = { "78WHGYVS6KC46": "gateau-complet" };

describe("Viennoise website orders", () => {
  beforeEach(() => {
    vi.stubEnv("CLOVER_ENV", "sandbox");
    vi.stubEnv("CLOVER_MERCHANT_ID", "test-merchant");
    vi.stubEnv("CLOVER_ECOMM_PRIVATE_KEY", "test-checkout");
    vi.stubEnv("CLOVER_WEBHOOK_SECRET", "test-webhook");
  });
  afterEach(() => vi.unstubAllEnvs());

  it("accepts the formats on all ten published products", () => {
    const products = brandItems(getBrand("viennoise"));
    expect(products).toHaveLength(10);
    for (const product of products) {
      expect(webCartItem(product.id)?.cloverItemId).toBe(product.cloverItemId);
      const group = pastrySize(product)!;
      expect(group.choices.length).toBeGreaterThan(0);
      for (const choice of group.choices) {
        const request = pickup(line(product.id, { [group.id]: choice.id }));
        expect(validateWebOrder(request)).toEqual({ valid: true, errors: [] });
      }
    }
  });

  it.each([
    line("coca-cola-coke"),
    line("cheesecake-oreo", otherWhole),
    line("cheesecake-fraise", otherWhole),
  ])("rejects $itemId alone or mixed, without changing the shared service", (other) => {
    expect(webCartItem(other.itemId)).toBeNull();
    for (const request of [pickup(other), pickup(slice, other)]) {
      expect(validateOrder(request).valid).toBe(true);
      expect(validateWebOrder(request)).toMatchObject({
        valid: false,
        errors: [{ code: "menu_changed" }],
      });
    }
  });

  it("preserves normal validation of malformed inputs and blocked formats", () => {
    expect(validateWebOrder(null as unknown as CheckoutRequest).valid).toBe(false);
    expect(validateWebOrder(pickup(line("cheesecake-amaretto", otherWhole))).valid).toBe(false);
  });

  it("removes foreign products from storage and keeps the selected slice", () => {
    const saved = [slice, line("cheesecake-oreo", otherWhole), line("coca-cola-coke")].map(
      (row) => ({ ...row, instructions: "", lineId: row.itemId, unitPrice: 8.25 }),
    );
    expect(reconcileSavedCart(saved, webCartItem, NDG_LOCATION_ID)).toMatchObject({
      removed: 2,
      updated: 0,
      lines: [{ itemId: slice.itemId, selections: slice.selections, unitPrice: 8.25 }],
    });
  });
});
