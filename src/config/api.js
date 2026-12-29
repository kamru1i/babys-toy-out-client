export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://toy-marketplace-server-side-orpin.vercel.app"
).replace(/\/$/, "");

export function formatPrice(price) {
  if (price === null || price === undefined || price === "") {
    return "$0";
  }
  const str = String(price).trim();
  if (str.startsWith("$")) {
    return str;
  }
  return `$${str}`;
}
