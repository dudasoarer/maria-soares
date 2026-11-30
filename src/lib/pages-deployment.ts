export const PAGES_BASE_PATH = "/maria-soares/";
export const PAGES_ORIGIN = "https://dudasoarer.github.io";
export function validateServerOrigin(value: string): string {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
    throw new Error("LOVABLE_SITE_URL must be a public HTTPS origin without a path or credentials.");
  }
  return url.origin;
}
