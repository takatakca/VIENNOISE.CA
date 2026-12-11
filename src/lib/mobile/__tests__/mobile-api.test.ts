import { describe, expect, it } from "vitest";
import {
  deviceScope,
  mobileCatalog,
  mobileCatalogMode,
  viennoiseMobileCatalog,
  parseReceipts,
  receiptAllows,
} from "@/lib/mobile/mobile-api.server";
import { signOrderGrant, verifyOrderGrant } from "@/lib/security/order-access.server";
import { appReturnUrls } from "@/lib/integration/providers/clover/orders";

const KEY = "k".repeat(40);
const OTHER = "o".repeat(40);

describe("MontrealHub app catalog", () => {
  const catalog = mobileCatalog("https://pppmtl.com", { onlineOrdering: true, interac: false });

  it("lists the real menu with absolute photo links", () => {
    expect(catalog.items.length).toBeGreaterThan(100);
    for (const item of catalog.items) {
      expect(item.image.startsWith("https://pppmtl.com/")).toBe(true);
      expect(item.name.fr.length).toBeGreaterThan(0);
    }
    expect(catalog.categories.every((c) => c.count > 0)).toBe(true);
  });

  it("shows every brand, PPP first, with rails pointing to menu items", () => {
    expect(catalog.brands[0]?.id).toBe("ppp");
    expect(catalog.brands.length).toBe(17);
    const ids = new Set(catalog.items.map((i) => i.id));
    for (const brand of catalog.brands) {
      for (const rail of brand.rails) for (const id of rail.itemIds) expect(ids.has(id)).toBe(true);
      if (brand.id !== "ppp") expect(brand.markSvg).toContain("<svg");
    }
  });

  it("never exposes a credential or a Clover merchant id", () => {
    const text = JSON.stringify(catalog);
    expect(text).not.toMatch(/token|secret|merchant/i);
  });

  it("turns Interac off when online ordering is off", () => {
    const off = mobileCatalog("https://pppmtl.com", { onlineOrdering: false, interac: true });
    expect(off.checkout.interac).toBe(false);
    expect(off.checkout.card).toBe(false);
  });
});

describe("Viennoise mobile catalog", () => {
  it("defaults to pickup and rejects invalid or ambiguous mode parameters", () => {
    const mode = (query: string) => mobileCatalogMode(new URLSearchParams(query));
    expect(mode("")).toBe("pickup");
    expect(mode("mode=pickup")).toBe("pickup");
    expect(mode("mode=delivery")).toBe("delivery");
    expect(mode("mode=")).toBeNull();
    expect(mode("mode=store")).toBeNull();
    expect(mode("mode=pickup&mode=delivery")).toBeNull();
  });

  it("quotes approved sizes once per channel without changing the next pickup request", () => {
    const origin = "https://viennoise.ca";
    const flags = { onlineOrdering: true, interac: false };
    const pickup = viennoiseMobileCatalog(origin, flags);
    const delivery = viennoiseMobileCatalog(origin, flags, "delivery");
    expect(pickup.mode).toBe("pickup");
    expect(delivery.mode).toBe("delivery");
    for (const catalog of [pickup, delivery]) {
      const delivered = catalog.mode === "delivery";
      expect(catalog.locations.map((l) => l.id)).toEqual(["loc-ndg-somerled"]);
      expect(catalog.items).toHaveLength(10);
      for (const item of catalog.items) {
        const cheesecake = item.id.startsWith("cheesecake-");
        const slice = cheesecake ? (delivered ? 990 : 949) : delivered ? 959 : 919;
        expect(item.price).toBe(slice / 100);
        const size = item.modifierGroups.find(
          (g) => g.id === (cheesecake ? "78WHGYVS6KC46" : "VGCWJKAKCS26T"),
        );
        expect(size?.choices.find((c) => c.id === "1-mcx")?.priceDelta).toBe(0);
        const whole = size?.choices.find((c) => c.id === "gateau-complet");
        if (cheesecake) expect(whole).toBeUndefined();
        else expect(whole?.priceDelta).toBe(((delivered ? 7074 : 6779) - slice) / 100);
      }
    }
    expect(viennoiseMobileCatalog(origin, flags, "pickup").items).toEqual(pickup.items);
  });

  it("only lists approved pastries and kitchens, with a single checkout destination", () => {
    const v = viennoiseMobileCatalog("https://viennoise.ca", {
      onlineOrdering: false,
      interac: true,
    });
    expect(v.items).toHaveLength(10);
    expect(v.categories.reduce((n, c) => n + c.count, 0)).toBe(10);
    expect(v.items.every((i) => i.image.startsWith("https://viennoise.ca/"))).toBe(true);
    expect(v.brands.map((b) => b.id)).toEqual(["viennoise"]);
    expect(v.locations.map((l) => l.id)).toEqual(["loc-ndg-somerled"]);
    expect(v.locations[0]?.address).toContain("6280");
    expect(v.kitchens.map((k) => k.id)).toEqual(["ndg", "st-leonard"]);
    expect(v.brands[0]?.kitchens.map((k) => k.kitchen)).toEqual(["ndg", "st-leonard"]);
    expect(v.kitchens.every((k) => k.hours?.opens === "11:00" && k.hours.closes === "23:00")).toBe(
      true,
    );
    expect(v.offers).toHaveLength(0);
    expect(v.checkout.card).toBe(false);
    expect(v.checkout.interac).toBe(false);
    expect(v.legal.help).toBe("https://viennoise.ca/contact");
    expect(JSON.stringify(v)).not.toMatch(/pppmtl\.com|PPP Pizzeria|6284 Avenue|Hochelaga/i);
  });
});

describe("MontrealHub app receipts", () => {
  it("accepts only a random 64-hex device id", () => {
    expect(deviceScope("a".repeat(64))).toBe(`app:${"a".repeat(64)}`);
    expect(deviceScope("short")).toBeNull();
    expect(deviceScope(null)).toBeNull();
  });

  it("reads an order only with a token signed for that order", () => {
    const token = signOrderGrant(["ord_abc12345"], KEY);
    expect(receiptAllows({ id: "ord_abc12345", token }, KEY, verifyOrderGrant)).toBe(true);
    expect(receiptAllows({ id: "ord_other9999", token }, KEY, verifyOrderGrant)).toBe(false);
    expect(receiptAllows({ id: "ord_abc12345", token }, OTHER, verifyOrderGrant)).toBe(false);
    expect(receiptAllows({ id: "ord_abc12345", token }, null, verifyOrderGrant)).toBe(false);
    const tampered = token.replace(/.$/, (c) => (c === "a" ? "b" : "a"));
    expect(receiptAllows({ id: "ord_abc12345", token: tampered }, KEY, verifyOrderGrant)).toBe(
      false,
    );
  });

  it("drops malformed receipt lists", () => {
    expect(parseReceipts(null)).toEqual([]);
    expect(parseReceipts({ orders: "x" })).toEqual([]);
    expect(
      parseReceipts({
        orders: [
          { id: "bad", token: "t" },
          { id: "ord_abc12345", token: "t" },
        ],
      }),
    ).toEqual([{ id: "ord_abc12345", token: "t" }]);
    expect(
      parseReceipts({ orders: Array(100).fill({ id: "ord_abc12345", token: "t" }) }),
    ).toHaveLength(30);
  });

  it("sends app payments back to the app page, never to the web receipt", () => {
    const urls = appReturnUrls("https://pppmtl.com", "ord_abc12345");
    expect(urls.success).toBe("https://pppmtl.com/app-return.html?order=ord_abc12345&paid=1");
    expect(urls.cancel).toContain("payment=cancelled");
  });
});
