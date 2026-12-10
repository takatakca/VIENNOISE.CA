import { brandDishIds, DEFAULT_BRAND_ID, getBrand } from "@/config/brands";
import { menuRepository } from "@/lib/menu-repository";

// The shared NDG inventory includes other brands. Never let a request header,
// a saved cart or a client-supplied brand broaden this deployment's web menu.
const webMenu = new Set(brandDishIds(getBrand(DEFAULT_BRAND_ID)));

export function webCartItem(itemId: string) {
  const item = menuRepository.getItem(itemId);
  return item?.cloverItemId && webMenu.has(item.cloverItemId) ? item : null;
}
