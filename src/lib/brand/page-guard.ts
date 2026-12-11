/**
 * Pages of the source app (pppmtl.com) that are still written for PPP Pizzeria: its pizza menu, PPP Rewards,
 * PPP deals, PPP careers, PPP help. They must not be served on another brand's domain until each page has been
 * adapted to that brand (name, logo, texts, menu, data). See docs/CLONE-PPP.md for the page-by-page list.
 *
 * Adapted pages are removed from this list one at a time, in the same commit as their adaptation.
 */
const PPP_ONLY_PREFIXES = [
  "/offers",
  "/rewards",
  "/about",
  "/careers",
  "/franchise",
  "/gift-cards",
  "/around-the-web",
  "/locations",
  "/faq",
  "/help",
  "/support",
  "/connect",
  "/account",
  "/phone-order",
  "/admin",
  "/dev",
] as const;

export function isPppOnlyPath(pathname: string, brandId?: string): boolean {
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (brandId === "viennoise" && path === "/offers") return false;
  return PPP_ONLY_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`));
}
