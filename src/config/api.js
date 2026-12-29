import { getAuth } from "firebase/auth";
import app from "../firebase/firebase.config";

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://toy-marketplace-server-side-orpin.vercel.app"
).replace(/\/$/, "");

export function formatPrice(price) {
  if (price === null || price === undefined || price === "") {
    return "$0";
  }
  const num = Number.parseFloat(String(price).replace(/[^0-9.-]/g, ""));
  if (Number.isFinite(num)) {
    return Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2)}`;
  }
  const str = String(price).trim();
  return str.startsWith("$") ? str : `$${str}`;
}

export function parsePrice(price) {
  if (typeof price === "number" && Number.isFinite(price)) {
    return price;
  }
  const parsed = Number.parseFloat(String(price ?? "").replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export async function authFetch(url, options = {}, userOverride = null) {
  const auth = getAuth(app);
  const currentUser = userOverride || auth.currentUser;
  if (!currentUser || typeof currentUser.getIdToken !== "function") {
    throw new Error("Please log in to continue.");
  }

  const token = await currentUser.getIdToken();
  const headers = new Headers(options.headers || {});
  headers.set("Authorization", `Bearer ${token}`);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(url, {
    ...options,
    headers,
  });
}
