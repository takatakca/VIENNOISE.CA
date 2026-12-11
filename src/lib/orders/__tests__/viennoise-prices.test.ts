import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NDG_LOCATION_ID } from "@/config/locations";
import { cloverSnapshot } from "@/data/clover/overlay";
import {
  createHostedCheckout,
  fetchLiveInventory,
} from "@/lib/integration/providers/clover/api.server";
import { cloverOrderAdapter, priceForInterac } from "@/lib/integration/providers/clover/orders";
import { resetIdempotencyForTests } from "../idempotency";
import { orderToUniversalDraft } from "../order-mapping";
import { createOrder, submitOrder, type CheckoutRequest } from "../order-service";
import { resetOrderStoreForTests } from "../order-store.server";

vi.mock("@/lib/integration/providers/clover/api.server", () => ({
  fetchLiveInventory: vi.fn(),
  fetchDefaultTaxRates: vi.fn(async () => null),
  createHostedCheckout: vi.fn(async () => ({
    ok: true,
    href: "https://checkout.clover.com/pay/mock",
    checkoutSessionId: "SESSION_MOCK",
  })),
}));

function order(orderType: CheckoutRequest["orderType"]) {
  const request: CheckoutRequest = {
    locationId: NDG_LOCATION_ID,
    orderType,
    deliveryAddress: orderType === "DELIVERY" ? "Montréal QC H3X 2B6" : null,
    customer: {
      customerId: null,
      takatakCustomerId: null,
      isGuest: true,
      name: "Test",
      phone: "5145550100",
      email: null,
    },
    lines: [
      {
        itemId: "gateau-carotte",
        quantity: 2,
        notes: "",
        selections: { VGCWJKAKCS26T: "gateau-complet", RTF1T0AZ71C4M: "extra-coulis-fraise" },
      },
      {
        itemId: "cheesecake-amaretto",
        quantity: 1,
        notes: "",
        selections: { "78WHGYVS6KC46": "1-mcx" },
      },
    ],
    notes: "",
    tip: 100,
  };
  const result = createOrder(request, "isolated-test");
  if (!result.ok) throw new Error(result.error.code);
  return result.data;
}

describe("Viennoise online pricing with isolated Clover", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetIdempotencyForTests();
    resetOrderStoreForTests();
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("CLOVER_ENV", "sandbox");
    vi.stubEnv("CLOVER_MERCHANT_ID", "test-merchant");
    vi.stubEnv("CLOVER_ECOMM_PRIVATE_KEY", "test-checkout");
    vi.stubEnv("CLOVER_WEBHOOK_SECRET", "test-webhook");
    vi.mocked(fetchLiveInventory).mockResolvedValue(cloverSnapshot);
  });
  afterEach(() => vi.unstubAllEnvs());

  it.each([
    { mode: "PICKUP", cake: 6779, slice: 949, fee: 0 },
    { mode: "DELIVERY", cake: 7074, slice: 990, fee: 500 },
  ] as const)(
    "prices $mode once before extras, quantity, fees, taxes and tip",
    async ({ mode, cake, slice, fee }) => {
      const created = order(mode);
      const unit = cake + 146;
      const subtotal = 2 * unit + slice;
      expect(created.subtotal).toBe(subtotal);
      expect(created.deliveryFee).toBe(fee);
      const draft = orderToUniversalDraft(created);
      const quote = await cloverOrderAdapter.quoteOrder(draft);
      if (!quote.ok) throw new Error(quote.message);
      expect(quote.data).toMatchObject({ subtotal, fees: fee + 100 });
      expect(await priceForInterac(draft, created.id)).toMatchObject({
        ok: true,
        data: { subtotal, total: quote.data.total },
      });
      expect(order(mode).id).toBe(created.id);
      const attempts = await Promise.all([submitOrder(created.id), submitOrder(created.id)]);
      for (const attempt of attempts) {
        expect(attempt).toMatchObject({ ok: true, data: { subtotal, total: quote.data.total } });
      }
      expect(createHostedCheckout).toHaveBeenCalledTimes(1);
      const sent = vi.mocked(createHostedCheckout).mock.calls[0]![0];
      expect(sent.shoppingCart.lineItems).toMatchObject([
        { price: unit, unitQty: 2 },
        { price: slice, unitQty: 1 },
        ...(fee ? [{ price: fee, unitQty: 1 }] : []),
        { price: 100, unitQty: 1 },
      ]);
    },
  );

  it("blocks a stale extra before a quote, Interac request or checkout session", async () => {
    const created = order("PICKUP");
    const inventory = structuredClone(cloverSnapshot);
    const sauces = inventory.modifierGroups.find((g) => g.id === "RTF1T0AZ71C4M")!;
    sauces.modifiers.find((m) => m.slug === "extra-coulis-fraise")!.price++;
    vi.mocked(fetchLiveInventory).mockResolvedValue(inventory);
    const draft = orderToUniversalDraft(created);
    expect(await cloverOrderAdapter.quoteOrder(draft)).toMatchObject({
      ok: false,
      message: "menu_changed",
    });
    expect(await priceForInterac(draft, created.id)).toMatchObject({
      ok: false,
      error: { code: "menu_changed" },
    });
    expect(await submitOrder(created.id)).toMatchObject({
      ok: false,
      error: { code: "menu_changed" },
    });
    expect(createHostedCheckout).not.toHaveBeenCalled();
  });
});
