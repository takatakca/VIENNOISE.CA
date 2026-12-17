import type { MenuItem } from "@/data/menu";
import { isPastrySizeGroup, isViennoiseDessert } from "./pastry-formats";

export type WebMode = "pickup" | "delivery";

/** Round a complete size once. A format is part of the product, toppings are not. */
export function webFormatCents(
  cloverItemId: string | null | undefined,
  basePlusFormatCents: number,
  mode: WebMode,
): number {
  if (!cloverItemId || !isViennoiseDessert(cloverItemId)) return basePlusFormatCents;
  const rate = mode === "delivery" ? 120 : 115;
  return Math.floor((basePlusFormatCents * rate + 50) / 100);
}

/** Always start with the validated raw item. Never mutate the shared Clover snapshot. */
export function webMenuItem(item: MenuItem, mode: WebMode): MenuItem {
  const id = item.cloverItemId;
  if (!id || !isViennoiseDessert(id) || item.price === null) return item;
  const raw = Math.round(item.price * 100);
  const base = webFormatCents(id, raw, mode);
  const priced: MenuItem = { ...item, price: base / 100 };
  if (item.modifierGroups) {
    priced.modifierGroups = item.modifierGroups.map((group) => {
      if (!isPastrySizeGroup(group.id)) return group;
      return {
        ...group,
        choices: group.choices.map((choice) => {
          if (choice.priceDelta === null) return choice;
          const size = raw + Math.round(choice.priceDelta * 100);
          return { ...choice, priceDelta: (webFormatCents(id, size, mode) - base) / 100 };
        }),
      };
    });
  }
  return priced;
}
