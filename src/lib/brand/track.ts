import { PLATFORM_NAMES, liveLinks, type Brand } from "@/config/brands";

/**
 * The ways to order that a franchise brand really offers, in the words of the "Suivre ma commande" page:
 * direct order, phone, then each delivery app where one of its kitchens has a live store page.
 * An app with no live page (DoorDash for Viennoise today) is never named.
 */
export function trackWays(brand: Pick<Brand, "id" | "kitchens">): string[] {
  const apps = new Set(
    brand.kitchens.flatMap(({ kitchen }) =>
      liveLinks(brand as Brand, kitchen).map((l) => PLATFORM_NAMES[l.platform]),
    ),
  );
  return ["commande directe", "téléphone", ...apps];
}

/** Meta description of /track on a franchise domain. */
export function trackDescription(brand: Pick<Brand, "id" | "name" | "kitchens">): string {
  const ways = trackWays(brand);
  const last = ways[ways.length - 1];
  return `Où suivre une commande ${brand.name} : ${ways.slice(0, -1).join(", ")} ou ${last}.`;
}
