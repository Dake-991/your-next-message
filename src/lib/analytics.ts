// Включите аналитику, заполнив ID ниже.
// Yandex Metrika: ID счётчика (число), например 98765432
// Google Analytics 4: Measurement ID, например "G-XXXXXXX"
export const YANDEX_METRIKA_ID: number | null = null;
export const GA_MEASUREMENT_ID: string | null = null;

declare global {
  interface Window {
    ym?: (id: number, action: string, ...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Универсальный трекер событий (YM + GA4). Безопасно вызывать всегда. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  try {
    if (YANDEX_METRIKA_ID && window.ym) {
      window.ym(YANDEX_METRIKA_ID, "reachGoal", name, params);
    }
    if (GA_MEASUREMENT_ID && window.gtag) {
      window.gtag("event", name, params);
    }
    if (import.meta.env.DEV) console.debug("[analytics]", name, params);
  } catch (e) {
    console.warn("analytics error", e);
  }
}
