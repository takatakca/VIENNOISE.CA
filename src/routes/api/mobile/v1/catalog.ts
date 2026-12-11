/**
 * Public Viennoise catalog. GET ?mode=pickup (default) or ?mode=delivery.
 * The response echoes mode. Refresh on mode changes, then use the matching
 * PICKUP or DELIVERY orderType for checkout. Prices already include the channel adjustment.
 */
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/mobile/v1/catalog")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { viennoisePublicOrigin } = await import("@/lib/brand/public-origin.server");
        const { jsonResponse, mobileCatalogMode, viennoiseMobileCatalog } =
          await import("@/lib/mobile/mobile-api.server");
        const mode = mobileCatalogMode(new URL(request.url).searchParams);
        if (!mode) return jsonResponse({ error: "invalid_mode" }, 400);
        const { orderAccessConfigured } = await import("@/lib/security/order-access.server");
        const { interacRequestsEnabled } = await import("@/lib/payments/interac-config.server");
        const { cloverCheckoutConfigured } =
          await import("@/lib/integration/providers/clover/config.server");
        const { NDG_LOCATION_ID } = await import("@/config/locations");
        const body = viennoiseMobileCatalog(
          viennoisePublicOrigin(),
          {
            onlineOrdering: orderAccessConfigured() && cloverCheckoutConfigured(NDG_LOCATION_ID),
            interac: interacRequestsEnabled(),
          },
          mode,
        );
        return new Response(JSON.stringify(body), {
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=120",
            "X-Robots-Tag": "noindex, nofollow",
          },
        });
      },
    },
  },
});
