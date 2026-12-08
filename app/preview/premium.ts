// Central premium-template config — single place to change prices / premium set.
// NOTE: the server (order API) looks prices up from HERE, never from the client,
// so users can't tamper with the amount in devtools.

export const PREMIUM_PRICE_INR = 49;
export const WATERMARK_REMOVAL_PRICE_INR = 29;
export const WATERMARK_REMOVAL_PRODUCT = "watermark_removal";

// Payments are enabled by default. Set NEXT_PUBLIC_PAYMENTS_ENABLED=false
// in your environment to make every template free.
export const PAYMENTS_ENABLED =
  process.env.NEXT_PUBLIC_PAYMENTS_ENABLED !== "false";

// Curated premium designs with richer borders, stronger color, and distinct
// styles. All other available templates remain free.
export const PREMIUM_TEMPLATE_IDS: number[] = [2, 6, 7, 16, 21, 29, 36, 37];

export function isPremiumTemplate(id: number): boolean {
  return PREMIUM_TEMPLATE_IDS.includes(id);
}

export function getTemplatePrice(id: number): number {
  return isPremiumTemplate(id) ? PREMIUM_PRICE_INR : 0;
}

// ---- Per-device unlock storage (localStorage) ----
// Simple and private: unlocks live only in the buyer's browser.
// For cross-device entitlements you would add user accounts + a database.
const UNLOCK_KEY = "biodata-premium-unlocks:v1";
const WATERMARK_REMOVAL_KEY = "biodata-watermark-removal:v1";

function readIds(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(UNLOCK_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((n) => typeof n === "number") : [];
  } catch {
    return [];
  }
}

export function readUnlocks(): number[] {
  return readIds();
}

export function hasUnlock(id: number): boolean {
  return readIds().includes(id);
}

export function saveUnlock(id: number): void {
  if (typeof window === "undefined") return;
  try {
    const ids = readIds();
    if (!ids.includes(id)) {
      ids.push(id);
      window.localStorage.setItem(UNLOCK_KEY, JSON.stringify(ids));
    }
  } catch {
    // storage full / private mode — purchase still verified, just not persisted
  }
}

export function hasWatermarkRemoval(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(WATERMARK_REMOVAL_KEY) === "true";
  } catch {
    return false;
  }
}

export function saveWatermarkRemoval(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(WATERMARK_REMOVAL_KEY, "true");
  } catch {
    // storage unavailable; payment remains verified for this session
  }
}
