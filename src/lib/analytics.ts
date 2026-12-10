/**
 * Lightweight first-party event helpers for monthly growth tracking.
 * Fires `semzi:analytics` CustomEvents and optional dataLayer pushes.
 */

export type AnalyticsEventName =
  | "page_view"
  | "add_to_cart"
  | "begin_checkout"
  | "purchase"
  | "newsletter_subscribe"
  | "contact_submit"
  | "search_open"
  | "whatsapp_click";

export type AnalyticsPayload = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(
  name: AnalyticsEventName,
  payload: AnalyticsPayload = {}
): void {
  if (typeof window === "undefined") return;

  const detail = {
    event: name,
    brand: "semzi",
    ts: Date.now(),
    ...payload,
  };

  window.dispatchEvent(new CustomEvent("semzi:analytics", { detail }));

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(detail);

  if (process.env.NODE_ENV === "development") {
    console.info("[semzi analytics]", detail);
  }
}

/** Metrics Semzi should review monthly (ops checklist). */
export const MONTHLY_METRICS = [
  "Conversion rate",
  "Average order value (AOV)",
  "Add-to-cart rate",
  "Organic sessions",
  "Core Web Vitals (LCP / INP / CLS)",
  "Newsletter signups",
  "COD confirmation rate",
] as const;
