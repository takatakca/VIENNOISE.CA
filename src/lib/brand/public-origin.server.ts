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
