import { describe, expect, it } from "vitest";
import { BRANDS, PLATFORM_NAMES, getBrand, liveLinks } from "@/config/brands";
import { trackDescription, trackWays } from "../track";

describe("/track on a franchise domain", () => {
  it("names only the delivery apps where the brand has a live store page", () => {
    for (const brand of BRANDS.filter((b) => b.id !== "ppp")) {
      const live = new Set(
        brand.kitchens.flatMap(({ kitchen }) =>
          liveLinks(brand, kitchen).map((l) => PLATFORM_NAMES[l.platform]),
        ),
      );
      const ways = trackWays(brand);
      expect(ways.slice(0, 2), brand.id).toEqual(["commande directe", "téléphone"]);
      expect(new Set(ways.slice(2)), brand.id).toEqual(live);
      expect(trackDescription(brand), brand.id).not.toMatch(/PPP/);
    }
  });

  it("describes Viennoise without an app it does not have a live page on", () => {
    const description = trackDescription(getBrand("viennoise"));
    expect(description).toBe(
      "Où suivre une commande Gâteau Montréal : commande directe, téléphone ou Uber Eats.",
    );
    expect(description).not.toMatch(/DoorDash|Skip/);
  });
});
