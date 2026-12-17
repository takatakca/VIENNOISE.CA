import type { ModifierGroup } from "@/data/catalog-types";
import type { MenuItem } from "@/data/menu";
import type { CloverItem } from "@/lib/integration/providers/clover/catalog";

const CAKE = "VGCWJKAKCS26T";
const CHEESECAKE = "78WHGYVS6KC46";
const cheesecakes = new Set(["CN917JJCM514Y", "6JV0JDXBMS79A"]);
const cakes = new Set([
  "Z68DXWMMA7B6W",
  "E7T25Y1XPHN3A",
  "XG8BV51VSMRG4",
  "T12CC1Z7W38ZM",
  "QBQDDD7V8TG68",
  "9PZ89C9Y5VJA0",
  "9VT6C1M23DNAR",
  "PKW78B88KZHPY",
]);
const cakePrices = { group: CAKE, slice: 799, whole: 5895 };
const cheesecakePrices = { group: CHEESECAKE, slice: 825, whole: 6000 };

export function isPastrySizeGroup(groupId: string): boolean {
  return groupId === CAKE || groupId === CHEESECAKE;
}

export function isViennoiseDessert(cloverId: string): boolean {
  return cakes.has(cloverId) || cheesecakes.has(cloverId);
}

/**
 * Only the ten approved desserts use these v3 pickup prices (in cents).
 * Filter the actual config, never forge a price or change the shared POS. Keeping
 * the group required even when missing prevents a stale cart becoming a slice.
 * Used for both the site snapshot and the fresh inventory before payment.
 */
export function pastryGroups(item: CloverItem, groups: ModifierGroup[]): ModifierGroup[] {
  const guard = cakes.has(item.id)
    ? cakePrices
    : cheesecakes.has(item.id)
      ? cheesecakePrices
      : null;
  const result = groups.map((group) => {
    if (!isPastrySizeGroup(group.id)) return group;
    const choices = group.choices
      .filter((choice) => {
        if (!guard) return true;
        if (group.id !== guard.group) return false;
        if (
          item.price !== guard.slice ||
          group.min !== 1 ||
          group.max !== 1 ||
          choice.priceDelta === null
        )
          return false;
        const total = item.price + Math.round(choice.priceDelta * 100);
        return (
          (choice.id === "1-mcx" && total === guard.slice) ||
          (choice.id === "gateau-complet" && total === guard.whole)
        );
      })
      .map((choice) => {
        if (choice.id === "1-mcx")
          return { ...choice, labelFr: "Une pointe", labelEn: "One slice" };
        if (choice.id === "gateau-complet")
          return { ...choice, labelFr: "Gâteau entier", labelEn: "Whole cake" };
        return choice;
      });
    return { ...group, labelFr: "Format", labelEn: "Size", choices };
  });
  if (guard && !result.some((group) => group.id === guard.group && group.choices.length > 0)) {
    return [
      {
        id: guard.group,
        labelFr: "Format",
        labelEn: "Size",
        required: true,
        min: 1,
        max: 1,
        choices: [],
      },
      ...result.filter((g) => g.id !== guard.group),
    ];
  }
  return result;
}

export function pastrySize(item: MenuItem) {
  return item.modifierGroups?.find((g) => isPastrySizeGroup(g.id));
}

/** Prices for a single format, before optional extras. */
export function pastryPrices(item: MenuItem) {
  const base = item.price;
  const group = pastrySize(item);
  if (!group || base === null) return [];
  return group.choices.flatMap((c) =>
    c.priceDelta === null
      ? []
      : [
          {
            id: c.id,
            fr: c.labelFr,
            en: c.labelEn,
            price: (Math.round(base * 100) + Math.round(c.priceDelta * 100)) / 100,
          },
        ],
  );
}

export function pastryMoney(amount: number, lang: string) {
  return lang === "fr" ? amount.toFixed(2).replace(".", ",") + " $" : "$" + amount.toFixed(2);
}
