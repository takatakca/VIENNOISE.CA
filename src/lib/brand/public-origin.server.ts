/** Server-configured return address for this dedicated deployment. Never use the request Host. */
export function viennoisePublicOrigin(): string {
  const configured = process.env["PUBLIC_SITE_URL"]?.trim();
  if (!configured) return "https://viennoise.ca";
  const url = new URL(configured);
  const dedicated =
    url.protocol === "https:" &&
    !url.port &&
    (url.hostname === "viennoise.ca" || url.hostname.endsWith(".viennoise.ca"));
  const local =
    process.env["NODE_ENV"] !== "production" &&
    url.protocol === "http:" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (
    !(dedicated || local) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error("Invalid Viennoise PUBLIC_SITE_URL");
  }
  return url.origin;
}

const primary = "https://viennoise.ca";
const www = "https://www.viennoise.ca";

/** Verify the actual return origin before creating an order, session or sign-in flow. */
export function returnOriginReady(sandbox = false): boolean {
  try {
    const site = viennoisePublicOrigin();
    return sandbox || site === primary || site === www;
  } catch {
    return false;
  }
}

/** Keep the web cart, sign-in state and guest receipt on the configured host. */
export function storefrontRedirect(request: Request): Response | null {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const url = new URL(request.url);
  if (url.pathname === "/healthz" || url.pathname.startsWith("/api/")) return null;
  if (!request.headers.get("accept")?.includes("text/html") && !url.pathname.startsWith("/auth/"))
    return null;
  const forwarded = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = (forwarded || request.headers.get("host") || url.host).toLowerCase();
  const source = "https://" + host.replace(/:443$/, "");
  if (source !== primary && source !== www) return null;
  if (!returnOriginReady()) return null;
  const destination = viennoisePublicOrigin();
  if (source === destination) return null;
  // Concatenation keeps even a path starting with // on the selected origin.
  return new Response(null, {
    status: 308,
    headers: { Location: destination + url.pathname + url.search, "Cache-Control": "no-store" },
  });
}
