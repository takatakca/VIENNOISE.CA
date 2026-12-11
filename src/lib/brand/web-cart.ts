import { brandDishIds, DEFAULT_BRAND_ID, getBrand } from "@/config/brands";
import { reconcileSavedCart } from "@/lib/cart";
import { menuRepository } from "@/lib/menu-repository";
import { webMenuItem, type WebMode } from "./channel-prices";

// The shared NDG inventory includes other brands. Never let a request header,
// a saved cart or a client-supplied brand broaden this deployment's web menu.
const webMenu = new Set(brandDishIds(getBrand(DEFAULT_BRAND_ID)));

export function webCartItem(itemId: string, mode?: WebMode) {
  const item = menuRepository.getItem(itemId);
  if (!item?.cloverItemId || !webMenu.has(item.cloverItemId)) return null;
  return mode === undefined ? item : webMenuItem(item, mode);
}

// Both a restored cart and a mode change must start from the raw catalogue.
// Reapplying a multiplier to the saved unitPrice would also mark up extras.
export function reconcileWebCart(saved: unknown, mode: WebMode, locationId: string | null) {
  return reconcileSavedCart(saved, (id) => webCartItem(id, mode), locationId);
}
