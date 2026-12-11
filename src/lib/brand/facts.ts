/**
 * Plain facts about a brand, written the same way everywhere (page "À propos", llms.txt, schema.org), so search
 * engines and AI assistants read the same name, address, phone (NAP), hours and dishes on every surface.
 */
import {
  BRANDS,
  CLOVER_ONLINE_ORDERING_URL,
  KITCHENS,
  kitchenFor,
  brandDishIds,
  brandOrigin,
  brandPhone,
  hoursText,
  formatTime,
  liveLinks,
  orderLinkUrl,
  PLATFORM_NAMES,
  type Brand,
  type ExtraItem,
  type Kitchen,
  type KitchenId,
} from "@/config/brands";
import { cloverItemMap } from "@/config/clover-item-map";
import { menuRepository } from "@/lib/menu-repository";
import { customCakeTerms } from "./viennoise";
import { webMenuItem, type WebMode } from "./channel-prices";
import { pastryPrices } from "@/lib/brand/pastry-formats";
import type { MenuItem } from "@/data/menu";

const siteIdByClover = new Map(cloverItemMap.map((s) => [s.clover, s.site]));

export function itemForClover(cloverId: string): MenuItem | null {
  const site = siteIdByClover.get(cloverId);
  return site ? menuRepository.getItem(site) : null;
}

const viennoisePhotos = import.meta.glob<string>("/src/assets/viennoise/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

export function brandItems(brand: Brand, ids = brandDishIds(brand), mode?: WebMode): MenuItem[] {
  return ids.flatMap((id) => {
    const raw = itemForClover(id);
    if (!raw) return [];
    const item = mode && brand.id === "viennoise" ? webMenuItem(raw, mode) : raw;
    const image = brand.id === "viennoise" && viennoisePhotos[`/src/assets/viennoise/${id}.webp`];
    if (!image) return [item];
    const thumbnail = viennoisePhotos[`/src/assets/viennoise/${id}-card.webp`] ?? image;
    const descriptionEn =
      id === "CN917JJCM514Y"
        ? "Amaretto cheesecake with almond and amaretto flavours."
        : id === "6JV0JDXBMS79A"
          ? "Pistachio cheesecake."
          : item.descriptionEn;
    return [{ ...item, descriptionEn, image, thumbnail, imageFit: "contain" as const }];
  });
}

export function kitchenAddress(k: Kitchen): string {
  return `${k.street}, ${k.city}, ${k.region} ${k.postalCode}`;
}

export function googleMapsUrl(cid: string): string {
  return `https://www.google.com/maps?cid=${cid}`;
}

/** Brands cooking in one kitchen (PPP first, then A–Z). */
export function brandsInKitchen(kitchen: KitchenId): Brand[] {
  return BRANDS.filter((b) => b.kitchens.some((k) => k.kitchen === kitchen)).sort((a, b) =>
    a.id === "ppp" ? -1 : b.id === "ppp" ? 1 : a.name.localeCompare(b.name, "fr"),
  );
}

/**
 * Where "Commander" goes first: Clover Online Ordering (pickup at the NDG kitchen) when its page is known, else the
 * site's own order page (also paid on Clover). Only for brands that cook at NDG.
 */
export function primaryOrderUrl(brand: Brand, origin: string): { url: string; external: boolean } {
  // The shared Clover storefront advertises 6284 Somerled. Viennoise lists 6280.
  if (brand.id === "viennoise") return { url: `${origin}/order#menu`, external: false };
  return CLOVER_ONLINE_ORDERING_URL
    ? { url: CLOVER_ONLINE_ORDERING_URL, external: true }
    : { url: `${origin}/order`, external: false };
}

const price = (n: number | null, lang: "fr" | "en") =>
  n === null ? "" : lang === "fr" ? `${n.toFixed(2).replace(".", ",")} $` : `$${n.toFixed(2)}`;

/** Dishes the brand sells that are not in Clover yet (shown, never in the cart). */
export function brandExtras(brand: Brand): ExtraItem[] {
  return brand.menu.flatMap((r) => r.extras ?? []);
}

/** "3,99 $" or "petit 3,99 $ · grand 4,99 $". */
export function extraPrice(item: ExtraItem, lang: "fr" | "en"): string {
  return item.sizes
    .map((s) => {
      const label = lang === "fr" ? s.labelFr : s.labelEn;
      return `${label ? `${label} ` : ""}${price(s.price, lang)}`;
    })
    .join(" · ");
}

/** "NDG, Saint-Léonard et Hochelaga" / "NDG, Saint-Léonard and Hochelaga". */
export function kitchenNames(brand: Brand, lang: "fr" | "en"): string {
  const names = brand.kitchens.map((k) =>
    lang === "fr" ? KITCHENS[k.kitchen].labelFr : KITCHENS[k.kitchen].labelEn,
  );
  return listJoin(names, lang);
}

/** "a, b et c" / "a, b and c". */
function listJoin(items: string[], lang: "fr" | "en"): string {
  const rest = [...items];
  const last = rest.pop();
  if (!rest.length) return last ?? "";
  return `${rest.join(", ")}${lang === "fr" ? " et " : " and "}${last}`;
}

/** NDG's hours when approved and past midnight: the only case where "ouvert tard" is true. */
function lateAtNdg(brand: Brand): string | null {
  const h = kitchenFor(brand, "ndg").hours;
  if (!h || !brand.kitchens.some((k) => k.kitchen === "ndg")) return null;
  return h.closes < h.opens ? h.closes : null;
}

/**
 * "ouvert tard (jusqu’à 3 h 15 à NDG)" / "ouvert tous les jours jusqu’à 23 h à Saint-Léonard": only approved hours
 * (a kitchen with `hours: null` is never described), never "24 h".
 */
export function lateText(brand: Brand, lang: "fr" | "en"): string {
  const late = lateAtNdg(brand);
  if (late) {
    const at = formatTime(late, lang);
    return lang === "fr" ? `ouvert tard (jusqu’à ${at} à NDG)` : `open late (until ${at} in NDG)`;
  }
  const k = brand.kitchens.map((b) => kitchenFor(brand, b.kitchen)).find((x) => x.hours);
  if (!k?.hours) return lang === "fr" ? "heures : appelez-nous" : "hours: please call us";
  const at = formatTime(k.hours.closes, lang);
  return lang === "fr"
    ? `ouvert tous les jours jusqu’à ${at} à ${k.labelFr}`
    : `open every day until ${at} in ${k.labelEn}`;
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** True when a delivery app shows one of the brand's stores today ("livraison" only then). */
export function hasDelivery(brand: Brand): boolean {
  return brand.kitchens.some((k) => liveLinks(brand, k.kitchen).length > 0);
}

/** Where the brand is, for titles: NDG when it cooks there, else "Saint-Léonard" (always with Montréal nearby). */
function mainPlace(brand: Brand): "NDG" | "Saint-Léonard" {
  return brand.kitchens.some((k) => k.kitchen === "ndg") ? "NDG" : "Saint-Léonard";
}

export function businessKind(brand: Brand, lang: "fr" | "en"): string {
  if (brand.id === "viennoise") return lang === "fr" ? "pâtisserie" : "pastry shop";
  return lang === "fr" ? "restaurant fast food" : "fast-food restaurant";
}

/** "NDG et Saint-Léonard, Montréal": the line under the H1 (KEYWORDS_MASTER §9: "OOEUF, fast food à NDG"). */
export function h1Line(brand: Brand, lang: "fr" | "en"): string {
  const where = kitchenNames(brand, lang);
  if (brand.id === "viennoise") {
    return lang === "fr"
      ? `Pâtisserie à Montréal · Gâteaux à la pointe ou entiers`
      : `Montréal pastry shop · Cakes by the slice or whole`;
  }
  return lang === "fr"
    ? `${cap(brand.titleHead)} · fast food à ${where}, Montréal`
    : `${cap(brand.seoDish.en)} · fast food in ${where}, Montréal`;
}

/**
 * Title (≤ 60 characters) and meta description (≤ 155) from KEYWORDS_MASTER §9:
 * "OOEUF : fast food à NDG, ouvert tard | Commander", "Fast food ouvert tard à NDG, jusqu'à 3 h : Big Matt, …".
 * Saint-Léonard alone closes at 23 h: never "ouvert tard" there.
 */
export function brandSeo(brand: Brand): { title: string; description: string } {
  const place = mainPlace(brand);
  const ndg = place === "NDG";
  const lateAt = lateAtNdg(brand);
  // Only approved hours appear in titles (a kitchen with `hours: null` is never described). Every brand is open
  // 11:00–23:00 except PPP at NDG (kitchenFor), so "ouvert tard" belongs to PPP alone.
  const sl =
    brand.kitchens.map((k) => kitchenFor(brand, k.kitchen)).find((k) => k.hours)?.hours ?? null;
  const late = lateAt ? "ouvert tard" : sl ? `ouvert jusqu’à ${formatTime(sl.closes, "fr")}` : null;
  const titles = [
    late && `${brand.name} : ${brand.titleHead} à ${place}, ${late} | Commander`,
    late && `${brand.name} : ${brand.titleHead} à ${place}, ${late}`,
    `${brand.name} : ${brand.titleHead} à ${place} | Commander`,
    `${brand.name} : ${brand.titleHead} à ${place}`,
  ].filter((t): t is string => Boolean(t));
  const title = titles.find((t) => t.length <= 60) ?? titles[titles.length - 1]!;

  const lead = lateAt
    ? `${cap(brand.titleHead)} ouvert tard à NDG, jusqu’à ${formatTime(lateAt, "fr")}`
    : sl
      ? `${cap(brand.titleHead)} ouvert tous les jours jusqu’à ${formatTime(sl.closes, "fr")}, à ${ndg ? "NDG" : "Saint-Léonard"} (Montréal)`
      : `${cap(brand.titleHead)} à ${ndg ? "NDG" : "Saint-Léonard"} (Montréal)`;
  const order = ndg
    ? `Commandez en ligne, cueillette${hasDelivery(brand) ? " ou livraison" : ""}.`
    : hasDelivery(brand)
      ? "Pour emporter ou en livraison."
      : "Commandez par téléphone, pour emporter.";
  // Its signature dishes when their names read well (not combo formulas like "6 MCX + Frites + …"),
  // else its food words (seoDish).
  const readable = (n: string) => n.length <= 28 && !/[+#(]/.test(n) && n !== n.toUpperCase();
  const dishes = brand.heroItems
    .map(itemForClover)
    .filter((i): i is MenuItem => i !== null)
    .map((i) => i.nameFr)
    .filter(readable);
  const candidates =
    dishes.length >= 2 ? [dishes.slice(0, 3).join(", "), dishes.slice(0, 2).join(", ")] : [];
  candidates.push(brand.seoDish.fr);
  let description = `${lead}. ${order}`;
  for (const list of candidates) {
    const text = `${lead} : ${list}. ${order}`;
    if (text.length <= 155) {
      description = text;
      break;
    }
  }
  return { title, description };
}

/** Search words for schema.org keywords and llms.txt (KEYWORDS_MASTER §8). */
export function brandKeywords(brand: Brand): string[] {
  return brand.keywords;
}

/** Neighbourhoods each kitchen really serves (KEYWORDS_MASTER §5, under 4 km). */
export const AREA_SERVED: Record<KitchenId, string[]> = {
  ndg: ["Notre-Dame-de-Grâce", "Côte-des-Neiges", "Westmount", "Côte-Saint-Luc"],
  "st-leonard": ["Saint-Léonard", "Anjou", "Montréal-Nord", "Saint-Michel"],
  // Proposed in the project fact sheet (§8b); the owner still confirms the delivery radius.
  hochelaga: ["Hochelaga-Maisonneuve", "Centre-Sud", "Rosemont", "Mercier-Ouest"],
};

/** One factual paragraph: real restaurant, addresses, hours, phone, dishes. */
export function factualAbout(brand: Brand, lang: "fr" | "en"): string {
  const kitchens = brand.kitchens.map((k) => kitchenFor(brand, k.kitchen));
  const phone = brandPhone(brand).display;
  const dishes = brandItems(brand)
    .slice(0, 6)
    .map((i) => (lang === "fr" ? i.nameFr : i.nameEn));
  const extras = brandExtras(brand)
    .slice(0, 4)
    .map((i) => (lang === "fr" ? i.nameFr : i.nameEn).toLowerCase());
  if (lang === "fr") {
    const where = listJoin(
      kitchens.map((k) => `au ${k.street} (${k.area}, ${k.postalCode})`),
      "fr",
    );
    return (
      `${brand.name} est ${brand.id === "viennoise" ? "une" : "un"} ${businessKind(brand, "fr")} de Montréal avec sa cuisine sur place, ${where}. ` +
      `${cap(lateText(brand, "fr"))}. Téléphone : ${phone}. ${hasDelivery(brand) ? "Livraison et cueillette." : "Pour emporter."}` +
      (dishes.length ? ` Au menu : ${dishes.join(", ")}.` : "") +
      (extras.length ? ` Aussi : ${extras.join(", ")}.` : "")
    );
  }
  const where = listJoin(
    kitchens.map((k) => `${k.street} (${k.area}, ${k.postalCode})`),
    "en",
  );
  return (
    `${brand.name} is a ${businessKind(brand, "en")} in Montréal with its own kitchen at ${where}. ` +
    `${cap(lateText(brand, "en"))}. Phone: ${phone}. ${hasDelivery(brand) ? "Delivery and pickup." : "Takeout."}` +
    (dishes.length ? ` On the menu: ${dishes.join(", ")}.` : "") +
    (extras.length ? ` Also: ${extras.join(", ")}.` : "")
  );
}

/** llms.txt for one brand domain (https://llmstxt.org): facts only, French first. */
export function llmsTxt(brand: Brand): string {
  const origin = brandOrigin(brand);
  const phone = brandPhone(brand);
  const lines: string[] = [];
  lines.push(`# ${brand.name}`, "");
  lines.push(`> ${brand.description.fr}`, "");
  lines.push(
    `Type : ${businessKind(brand, "fr")} (${brand.seoDish.fr}) · ${hasDelivery(brand) ? "livraison et cueillette" : "pour emporter"} · ${lateText(brand, "fr")} · ${kitchenNames(brand, "fr")}, Montréal.`,
    "",
    `Mots-clés : ${brandKeywords(brand).join(", ")}.`,
    "",
  );
  if (brand.id === "viennoise") {
    lines.push(customCakeTerms.fr, customCakeTerms.en, `- Too Good To Go : ${origin}/offers`, "");
  }
  lines.push(factualAbout(brand, "fr"), "");
  lines.push(`English: ${factualAbout(brand, "en")}`, "");
  if (brand.alternateNames?.length)
    lines.push(`Aussi connu sous le nom : ${brand.alternateNames.join(", ")}.`, "");
  lines.push("## Adresses, heures et téléphone");
  for (const { kitchen: id, googleCid } of brand.kitchens) {
    const k = kitchenFor(brand, id);
    lines.push(
      `- ${brand.name} (${k.labelFr}) : ${kitchenAddress(k)}, Canada · ${hoursText(k, "fr")} · ${phone.display}` +
        (googleCid ? ` · Google : ${googleMapsUrl(googleCid)}` : ""),
    );
  }
  lines.push("", "## Commander");
  if (brand.kitchens.some((k) => k.kitchen === "ndg")) {
    const primary = primaryOrderUrl(brand, origin);
    lines.push(
      primary.external
        ? `- Commande en ligne directe (Clover, cueillette à NDG) : ${primary.url}`
        : `- Menu et commande : ${primary.url}`,
    );
  }
  for (const { kitchen: id } of brand.kitchens) {
    for (const link of liveLinks(brand, id)) {
      lines.push(
        `- ${PLATFORM_NAMES[link.platform]} (${KITCHENS[id].labelFr}) : ${orderLinkUrl(link, "fr")}`,
      );
    }
  }
  lines.push(`- Téléphone : ${phone.display}`);
  const items = brandItems(brand, undefined, "pickup");
  if (items.length) {
    lines.push(
      "",
      brand.id === "viennoise"
        ? "## Menu web au ramassage (prix en dollars canadiens, avant taxes)"
        : "## Menu (prix en dollars canadiens, avant taxes)",
    );
    for (const i of items) {
      const formats = brand.id === "viennoise" ? pastryPrices(i) : [];
      const prices = formats.length
        ? formats.map((size) => size.fr + " " + price(size.price, "fr")).join(" · ")
        : price(i.price, "fr");
      lines.push(`- ${i.nameFr} : ${prices}${i.descriptionFr ? ` — ${i.descriptionFr}` : ""}`);
    }
  }
  const extras = brandExtras(brand);
  if (extras.length) {
    lines.push("", "## Aussi au menu (pas encore dans la commande en ligne : par téléphone)");
    for (const x of extras) lines.push(`- ${x.nameFr} : ${extraPrice(x, "fr")}`);
  }
  lines.push("", "## Pages");
  lines.push(`- Accueil et menu : ${origin}/`);
  lines.push(`- Tous les restaurants de la même cuisine : ${origin}/marques`);
  lines.push(`- Menu complet et commande : ${origin}/order`);
  lines.push(`- Adresses et coordonnées : ${origin}/contact`);
  return `${lines.join("\n")}\n`;
}

/** llms.txt on PPP's domain: PPP first, then every brand of the group with its own site. */
export function hubLlmsTxt(): string {
  const ppp = BRANDS.find((b) => b.id === "ppp")!;
  const lines = [
    llmsTxt(ppp).trimEnd(),
    "",
    "## Les restaurants de nos cuisines (NDG et Saint-Léonard)",
  ];
  for (const b of BRANDS.filter((x) => x.id !== "ppp")) {
    const where = b.kitchens.map((k) => KITCHENS[k.kitchen].labelFr).join(" et ");
    lines.push(
      `- ${b.name} (${b.cuisine.fr.join(", ")}) · ${where} : ${brandOrigin(b)}/ · ${brandOrigin(b)}/llms.txt`,
    );
  }
  return `${lines.join("\n")}\n`;
}

export type FaqEntry = { q: string; a: string };

/**
 * Questions customers ask before ordering, answered only from the brand's approved data (phone, addresses, hours,
 * live order links). Nothing here is invented: no delivery area, lead time or allergen claim.
 */
export function brandFaq(brand: Brand, lang: "fr" | "en"): FaqEntry[] {
  const fr = lang === "fr";
  const phone = brandPhone(brand).display;
  const kitchens = brand.kitchens.map((k) => kitchenFor(brand, k.kitchen));
  const withHours = kitchens.filter((k) => k.hours);
  const apps = [
    ...new Set(
      brand.kitchens.flatMap((k) =>
        liveLinks(brand, k.kitchen).map((l) => PLATFORM_NAMES[l.platform]),
      ),
    ),
  ];
  const out: FaqEntry[] = [];
  if (withHours.length) {
    out.push({
      q: fr
        ? `Quelles sont les heures d’ouverture de ${brand.name} ?`
        : `What are ${brand.name}'s opening hours?`,
      a:
        withHours
          .map((k) => `${fr ? k.labelFr : k.labelEn} : ${hoursText(k, lang)}`)
          .join(fr ? ". " : ". ") + ".",
    });
  }
  out.push({
    q: fr ? `Où se trouve ${brand.name} ?` : `Where is ${brand.name}?`,
    a:
      kitchens
        .map((k) => `${fr ? k.labelFr : k.labelEn} : ${k.street}, ${k.city} ${k.postalCode}`)
        .join(". ") + ".",
  });
  out.push({
    q: fr ? "Comment commander ?" : "How do I order?",
    a: fr
      ? `En ligne (cueillette à NDG)${apps.length ? `, sur ${apps.join(" ou ")}` : ""}, ou par téléphone au ${phone}.`
      : `Online (pickup at NDG)${apps.length ? `, on ${apps.join(" or ")}` : ""}, or by phone at ${phone}.`,
  });
  if (brand.id === "viennoise") {
    out.push(
      {
        q: fr
          ? "Comment choisir entre une pointe et un gâteau entier ?"
          : "How do I choose a slice or a whole cake?",
        a: fr
          ? `Sélectionnez le format sur la fiche du gâteau. Pour un cheesecake entier, appelez le ${phone} afin de confirmer le prix et la disponibilité avant de vous déplacer.`
          : `Select a size on the cake’s page. For a whole cheesecake, call ${phone} to confirm the price and availability before visiting.`,
      },
      {
        q: fr ? "Comment commander un gâteau sur mesure ?" : "How do I order a custom cake?",
        a: fr
          ? `${customCakeTerms.fr} Appelez le ${phone} pour confirmer la date de ramassage, le nombre de parts, la saveur et le prix.`
          : `${customCakeTerms.en} Call ${phone} to confirm the pickup date, serving size, flavour and price.`,
      },
      {
        q: fr ? "Comment vérifier les allergènes ?" : "How can I check for allergens?",
        a: fr
          ? `Avant de commander, appelez le ${phone}. Indiquez le dessert et les garnitures qui vous intéressent et demandez quels ingrédients sont utilisés et s’il y a un risque de contact croisé.`
          : `Before ordering, call ${phone}. Tell us which dessert and toppings you’re considering and ask about ingredients and possible cross-contact.`,
      },
    );
    return out;
  }
  out.push({
    q: fr
      ? "Peut-on commander un gâteau entier ou à la pointe ?"
      : "Can I order a whole cake or a slice?",
    a: fr
      ? `Oui : chaque gâteau se commande à la pointe ou entier. Pour une demande particulière, appelez le ${phone}.`
      : `Yes: every cake comes by the slice or whole. For a special request, call ${phone}.`,
  });
  return out;
}
