import { usePPP } from "@/context/ppp-store";
import type { ReactNode } from "react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { CartPanel } from "@/components/order/cart-panel";

/** Header, footer and the shared overlays (search, order choices, one cart) around a franchise page. */
export function FranchiseShell({ children }: { children: ReactNode }) {
  const { t } = usePPP();
  return (
    <div id="top" className="min-h-screen bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded focus:bg-background focus:p-3 focus:text-foreground"
      >
        {t("Skip to main content", "Aller au contenu principal", "Saltar al contenido principal")}
      </a>
      <PPPHeader />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <PPPFooter />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
      <CartPanel />
    </div>
  );
}
