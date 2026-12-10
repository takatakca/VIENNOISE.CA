import type { ModifierGroup } from "@/data/catalog-types";
import type { MenuItem } from "@/data/menu";
import type { CloverItem } from "@/lib/integration/providers/clover/catalog";

const CAKE = "VGCWJKAKCS26T";
const CHEESECAKE = "78WHGYVS6KC46";
const protectedItems = new Set(["CN917JJCM514Y", "6JV0JDXBMS79A"]);

/**
 * The v3 pickup catalogue sets 825 / 6000 cents for the two Viennoise cheesecakes.
 * Filter the actual config, never forge a price or change the shared POS. Keeping
 * the group required even when missing prevents a stale cart becoming a slice.
 * Used for both the site snapshot and the fresh inventory before payment.
 */
export function pastryGroups(item: CloverItem, groups: ModifierGroup[]): ModifierGroup[] {
  const guard = protectedItems.has(item.id);
  const result = groups.map((group) => {
    if (group.id !== CAKE && group.id !== CHEESECAKE) return group;
    const choices = group.choices
      .filter((choice) => {
        if (!guard || group.id !== CHEESECAKE) return true;
        if (item.price !== 825 || group.min !== 1 || group.max !== 1 || choice.priceDelta === null)
          return false;
        const total = item.price + Math.round(choice.priceDelta * 100);
        return (
          (choice.id === "1-mcx" && total === 825) ||
          (choice.id === "gateau-complet" && total === 6000)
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
  if (guard && !result.some((group) => group.id === CHEESECAKE && group.choices.length > 0)) {
    return [
      {
        id: CHEESECAKE,
        labelFr: "Format",
        labelEn: "Size",
        required: true,
        min: 1,
        max: 1,
        choices: [],
      },
      ...result.filter((g) => g.id !== CHEESECAKE),
    ];
  }
  return result;
}

export function pastrySize(item: MenuItem) {
  return item.modifierGroups?.find((g) => g.id === CAKE || g.id === CHEESECAKE);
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
