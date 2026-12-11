import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { locations, type Lang, type Location, type OrderMode } from "@/data/menu";
import { brandKitchens, useBrand } from "@/context/brand";
import { brandPhone, hoursText, type Brand } from "@/config/brands";
import { NDG_LOCATION_ID, locationById, restaurantLocations } from "@/config/locations";
import { track } from "@/lib/analytics";
import { canAddCartLine, newLine, type CartLine, type LineSelections } from "@/lib/cart";

import { keepKnownSelections } from "@/lib/modifiers";
import { reconcileWebCart, webCartItem } from "@/lib/brand/web-cart";
import { isLang } from "@/i18n/types";
import { translate, type TranslationKey } from "@/i18n";

const KEY = "ppp.session.v1";

export type SupportOrderChannel =
  "direct" | "phone" | "uber_eats" | "doordash" | "skip" | "not_yet";

export interface SavedAddress {
  id: string;
  label?: string;
  street: string;
  unit?: string;
  city: string;
  province: string;
  postalCode: string;
  instructions?: string;
}

interface Persisted {
  lang: Lang;
  /** Set only once the customer has explicitly picked a language. */
  preferredLanguage?: Lang;
  locationId: string | null;
  /** Selected storefront in the multi-location registry (config/locations). */
  selectedLocationId: string;
  mode: OrderMode;
  recentSearches: string[];
  cart: CartLine[];
  /** Last order channel + location picked in the Support decision tree. */
  lastSupportChannel: SupportOrderChannel | null;
  lastSupportLocationId: string | null;
  /** Item ids the customer has favourited. Stored locally until TAKATAK identity is ready. */
  favourites: string[];
  /** Delivery addresses saved from checkout. Stored locally until TAKATAK identity is ready. */
  savedAddresses: SavedAddress[];
}

interface Store extends Persisted {
  setLang: (lang: Lang) => void;
  /** Records an explicit customer language choice (used by the welcome experience). */
  setPreferredLanguage: (lang: Lang) => void;
  tr: (key: TranslationKey) => string;
  setLocationId: (id: string | null) => void;
  setSelectedLocationId: (id: string) => void;
  setMode: (mode: OrderMode) => void;
  setSupportContext: (channel: SupportOrderChannel, locationId?: string | null) => void;
  addRecentSearch: (q: string) => void;
  clearRecentSearches: () => void;
  searchOpen: boolean;
  searchSeed: string;
  openSearch: (seed?: string) => void;
  closeSearch: () => void;
  locationSheetOpen: boolean;
  openLocationSheet: () => void;
  closeLocationSheet: () => void;
  orderSheetOpen: boolean;
  openOrderSheet: () => void;
  closeOrderSheet: () => void;
  addToCart: (
    itemId: string,
    quantity: number,
    instructions: string,
    selections?: LineSelections,
  ) => void;
  setLineQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  /**
   * Inline three-language helper. Spanish is optional: when a screen has no
   * Spanish copy yet the customer sees English, never an empty string.
   */
  t: (en: string, fr: string, es?: string) => string;
  addFavourite: (itemId: string) => void;
  removeFavourite: (itemId: string) => void;
  isFavourite: (itemId: string) => boolean;
  addSavedAddress: (address: Omit<SavedAddress, "id">) => void;
  removeSavedAddress: (id: string) => void;
  /** Adds every reorderable line to the cart. Lines with unknown items are skipped. */
  reorderToCart: (
    lines: Array<{
      itemId: string;
      quantity: number;
      notes: string;
      selections: Record<string, string>;
    }>,
  ) => void;
}

const defaults: Persisted = {
  lang: "en",
  locationId: locations[0]?.id ?? null,
  selectedLocationId: NDG_LOCATION_ID,
  mode: "pickup",
  recentSearches: [],
  cart: [],
  lastSupportChannel: null,
  lastSupportLocationId: null,
  favourites: [],
  savedAddresses: [],
};

const PPPContext = createContext<Store | null>(null);

export function PPPProvider({ children }: { children: ReactNode }) {
  // Franchise domains start in French (Québec); PPP keeps English. A saved choice still wins.
  const brand = useBrand();
  const [state, setState] = useState<Persisted>(() =>
    brand.id === "ppp" ? defaults : { ...defaults, lang: "fr" },
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchSeed, setSearchSeed] = useState("");
  const [locationSheetOpen, setLocationSheetOpen] = useState(false);
  const [orderSheetOpen, setOrderSheetOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartRecovery, setCartRecovery] = useState<{ removed: number; updated: number } | null>(
    null,
  );

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const stored = JSON.parse(raw) as Partial<Persisted>;
        // Older sessions predate Spanish / preferredLanguage — keep them loadable.
        if (stored.lang && !isLang(stored.lang)) delete stored.lang;
        if (stored.preferredLanguage && !isLang(stored.preferredLanguage)) {
          delete stored.preferredLanguage;
        }
        // Drop stale location ids from earlier location records.
        if (stored.locationId && !locations.some((l) => l.id === stored.locationId)) {
          stored.locationId = defaults.locationId;
        }
        if (
          stored.selectedLocationId &&
          !restaurantLocations.some((l) => l.id === stored.selectedLocationId)
        ) {
          stored.selectedLocationId = defaults.selectedLocationId;
        }
        if (stored.mode !== "pickup" && stored.mode !== "delivery") stored.mode = defaults.mode;
        // Always reconcile historical localStorage against today's Clover-backed catalog.
        // Tell the guest when obsolete items/options/prices changed instead of hiding it.
        if (stored.cart !== undefined) {
          const savedCart = stored.cart;
          const recovery = reconcileWebCart(
            savedCart,
            stored.mode,
            stored.locationId ?? defaults.locationId,
          );
          stored.cart = recovery.lines;
          const removed = recovery.removed + (Array.isArray(savedCart) ? 0 : 1);
          if (removed || recovery.updated) {
            setCartRecovery({ removed, updated: recovery.updated });
          }
          // Save the sanitized copy so a reload does not repeat the same warning.
          try {
            window.localStorage.setItem(KEY, JSON.stringify(stored));
          } catch {
            /* storage unavailable */
          }
        }
        setState((s) => ({ ...s, ...stored }));
      }
    } catch {
      /* ignore unreadable storage */
    }
  }, []);

  const persist = useCallback((next: Persisted) => {
    setState(next);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<Store>(() => {
    return {
      ...state,
      setLang: (lang) => persist({ ...state, lang, preferredLanguage: lang }),
      setPreferredLanguage: (lang) => persist({ ...state, lang, preferredLanguage: lang }),
      tr: (key) => translate(state.lang, key),
      setLocationId: (locationId) => {
        track("location_selected", { locationId });
        persist({ ...state, locationId });
      },
      setSelectedLocationId: (selectedLocationId) => {
        track("location_selected", { locationId: selectedLocationId });
        persist({ ...state, selectedLocationId });
      },
      setMode: (mode) => {
        track("order_mode_selected", { mode });
        if (mode === state.mode) return;
        const { lines, removed, updated } = reconcileWebCart(state.cart, mode, state.locationId);
        if (removed) setCartRecovery({ removed, updated });
        persist({ ...state, mode, cart: lines });
      },
      setSupportContext: (channel, locId) => {
        persist({
          ...state,
          lastSupportChannel: channel,
          lastSupportLocationId: locId !== undefined ? locId : state.lastSupportLocationId,
        });
      },
      addRecentSearch: (q) => {
        const clean = q.trim();
        if (!clean) return;
        const recentSearches = [clean, ...state.recentSearches.filter((r) => r !== clean)].slice(
          0,
          6,
        );
        persist({ ...state, recentSearches });
      },
      clearRecentSearches: () => persist({ ...state, recentSearches: [] }),
      addToCart: (itemId, quantity, instructions, selections) => {
        const item = webCartItem(itemId, state.mode);
        if (!item || !canAddCartLine(item, quantity, selections ?? {}, state.locationId)) return;
        track("cart_item_added", { itemId, quantity });
        persist({
          ...state,
          cart: [...state.cart, newLine(item, quantity, instructions, selections ?? {})],
        });
        setCartOpen(true);
      },
      setLineQuantity: (lineId, quantity) => {
        if (!Number.isSafeInteger(quantity) || quantity > 50) return;
        persist({
          ...state,
          cart:
            quantity <= 0
              ? state.cart.filter((l) => l.lineId !== lineId)
              : state.cart.map((l) => (l.lineId === lineId ? { ...l, quantity } : l)),
        });
      },
      removeLine: (lineId) =>
        persist({ ...state, cart: state.cart.filter((l) => l.lineId !== lineId) }),
      clearCart: () => persist({ ...state, cart: [] }),
      cartOpen,
      openCart: () => {
        setCartRecovery(null);
        setCartOpen(true);
      },
      closeCart: () => setCartOpen(false),
      searchOpen,
      searchSeed,
      openSearch: (seed = "") => {
        setSearchSeed(seed);
        setSearchOpen(true);
        track("food_search_started", { seed });
      },
      closeSearch: () => setSearchOpen(false),
      locationSheetOpen,
      openLocationSheet: () => setLocationSheetOpen(true),
      closeLocationSheet: () => setLocationSheetOpen(false),
      orderSheetOpen,
      openOrderSheet: () => setOrderSheetOpen(true),
      closeOrderSheet: () => setOrderSheetOpen(false),
      t: (en, fr, es) => {
        if (state.lang === "fr") return fr;
        if (state.lang === "es") return es && es.length > 0 ? es : en;
        return en;
      },
      addFavourite: (itemId) => {
        if (state.favourites.includes(itemId)) return;
        track("favourite_added", { itemId });
        persist({ ...state, favourites: [...state.favourites, itemId] });
      },
      removeFavourite: (itemId) => {
        track("favourite_removed", { itemId });
        persist({ ...state, favourites: state.favourites.filter((id) => id !== itemId) });
      },
      isFavourite: (itemId) => state.favourites.includes(itemId),
      addSavedAddress: (address) => {
        const id = `addr_${Date.now().toString(36)}`;
        track("saved_address_added", { id });
        persist({ ...state, savedAddresses: [...state.savedAddresses, { ...address, id }] });
      },
      removeSavedAddress: (id) => {
        track("saved_address_removed", { id });
        persist({
          ...state,
          savedAddresses: state.savedAddresses.filter((a) => a.id !== id),
        });
      },
      reorderToCart: (lines) => {
        const added: string[] = [];
        const cart = [...state.cart];
        for (const line of lines) {
          const item = webCartItem(line.itemId, state.mode);
          if (!item) continue;
          const selections = keepKnownSelections(item.modifierGroups ?? [], line.selections ?? {});
          if (!canAddCartLine(item, line.quantity, selections, state.locationId)) continue;
          cart.push(newLine(item, line.quantity, line.notes, selections));
          added.push(item.id);
        }
        if (added.length > 0) {
          track("reorder_added", { itemIds: added });
          persist({ ...state, cart });
          setCartOpen(true);
        }
      },
    };
  }, [state, persist, searchOpen, searchSeed, locationSheetOpen, orderSheetOpen, cartOpen]);

  const recoveryMessage = cartRecovery
    ? state.lang === "fr"
      ? `Votre panier sauvegardé a changé : ${cartRecovery.removed} article(s) retiré(s), ${cartRecovery.updated} article(s) mis à jour. Vérifiez les choix et les prix avant de commander.`
      : state.lang === "es"
        ? `Tu pedido guardado cambió: ${cartRecovery.removed} artículo(s) eliminado(s) y ${cartRecovery.updated} actualizado(s). Revisa las opciones y los precios.`
        : `Your saved cart changed: ${cartRecovery.removed} item(s) removed and ${cartRecovery.updated} updated. Review choices and prices before ordering.`
    : "";

  return (
    <PPPContext.Provider value={value}>
      {children}
      {cartRecovery && !cartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-3 right-3 z-[96] mx-auto max-w-lg border border-primary bg-card p-4 text-foreground shadow-xl sm:bottom-5"
        >
          <p className="text-sm leading-relaxed">{recoveryMessage}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-wider">
            <button
              type="button"
              className="bg-primary px-4 py-2 text-primary-foreground focus-ppp"
              onClick={() => {
                setCartRecovery(null);
                setCartOpen(true);
              }}
            >
              {state.lang === "fr"
                ? "Vérifier mon panier"
                : state.lang === "es"
                  ? "Revisar mi pedido"
                  : "Review my cart"}
            </button>
            <button
              type="button"
              className="border border-border px-4 py-2 focus-ppp"
              onClick={() => setCartRecovery(null)}
            >
              {state.lang === "fr" ? "Fermer" : state.lang === "es" ? "Cerrar" : "Dismiss"}
            </button>
          </div>
        </div>
      )}
    </PPPContext.Provider>
  );
}

export function usePPP() {
  const ctx = useContext(PPPContext);
  if (!ctx) throw new Error("usePPP must be used inside PPPProvider");
  return ctx;
}

function orderingLocation(brand: Brand, locationId: string | null, lang: Lang): Location | null {
  const location = locations.find((l) => l.id === locationId);
  if (brand.id !== "viennoise" || !location) return location ?? null;
  if (location.id !== NDG_LOCATION_ID) return null;
  const pickup = brandKitchens(brand, lang).find(({ kitchen }) => kitchen.id === "ndg");
  if (!pickup) return null;
  const { kitchen, links } = pickup;
  const phone = brandPhone(brand);
  const urlFor = (platform: "ubereats" | "doordash" | "skip") =>
    links.find(({ link }) => link.platform === platform)?.url ?? null;
  return {
    ...location,
    name: `${brand.name} · ${lang === "fr" ? kitchen.labelFr : kitchen.labelEn}`,
    address: kitchen.street,
    city: kitchen.city,
    province: kitchen.region,
    postalCode: kitchen.postalCode,
    phone: phone.display,
    hours: hoursText(kitchen, lang),
    services: [],
    channels: links.map(({ link, name }) => ({
      id: link.platform,
      label: name,
      kind: "marketplace",
    })),
    links: {
      directPickupUrl: null,
      directDeliveryUrl: null,
      uberEatsUrl: urlFor("ubereats"),
      doorDashUrl: urlFor("doordash"),
      skipUrl: urlFor("skip"),
      tooGoodToGoUrl: null,
      phoneOrderNumber: phone.e164,
    },
  };
}

export function useSelectedLocation() {
  const { locationId, lang } = usePPP();
  const brand = useBrand();
  return useMemo(() => orderingLocation(brand, locationId, lang), [brand, locationId, lang]);
}

/** The selected storefront from the multi-location registry (config/locations). */
export function useSelectedRestaurantLocation() {
  const { selectedLocationId } = usePPP();
  return locationById(selectedLocationId) ?? restaurantLocations[0]!;
}
