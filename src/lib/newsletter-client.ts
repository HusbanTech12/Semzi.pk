/** Shared client helper for newsletter forms (CTA, footer). */

import { trackEvent } from "@/lib/analytics";

export type NewsletterResult = {
  success: boolean;
  couponCode?: string;
  percentOff?: number;
  alreadySubscribed?: boolean;
  message?: string;
  error?: string;
};

export async function subscribeNewsletterClient(
  email: string,
  source: string
): Promise<NewsletterResult> {
  const res = await fetch("/api/newsletter", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email.trim(), source }),
  });

  const data = (await res.json()) as NewsletterResult;
  if (!res.ok || !data.success) {
    return {
      success: false,
      error: data.error || "Could not subscribe. Please try again.",
    };
  }
  trackEvent("newsletter_subscribe", {
    source,
    alreadySubscribed: Boolean(data.alreadySubscribed),
  });
  return data;
}
