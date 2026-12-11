import { brandOrigin, DEFAULT_BRAND_ID, getBrand } from "@/config/brands";
import { currentOrigin } from "@/lib/brand/current";

/** This deployment's canonical origin, independent of any request headers. */
export const SITE_URL = brandOrigin(getBrand(DEFAULT_BRAND_ID));

/**
 * Absolute URL on the site the visitor is on: the brand picked by the domain (`src/config/brands.ts`), e.g.
 * "/menu" -> "https://viennoise.ca/menu" on viennoise.ca, "https://ooeuf.ca/menu" on ooeuf.ca.
 */
export function canonicalUrl(path: string): string {
  const origin = currentOrigin();
  if (path === "/" || path === "") return `${origin}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalized}`;
}
