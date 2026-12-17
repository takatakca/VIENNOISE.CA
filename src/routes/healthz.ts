/** Lightweight server liveness endpoint for Coolify. No secrets, order details, or credentials are exposed.
 * A 200 here proves the TanStack/Nitro request handler is reachable, NOT that Clover is configured.
 */
import { createFileRoute } from "@tanstack/react-router";

declare const __VIENNOISE_BUILD_COMMIT__: string | null;

export const Route = createFileRoute("/healthz")({
  server: {
    handlers: {
      GET: async () => {
        // An old image must never claim a newer revision from its runtime environment.
        const commit = __VIENNOISE_BUILD_COMMIT__;
        return Response.json(
          { status: "ok", service: "viennoise", commit },
          {
            headers: {
              "Cache-Control": "no-store",
              "X-Robots-Tag": "noindex, nofollow",
            },
          },
        );
      },
    },
  },
});
