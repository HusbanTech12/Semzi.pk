import { formatFreeShippingThreshold } from "@/lib/commerce";

export type FaqItem = {
  id: string;
  q: string;
  a: string;
};

const freeDelivery = formatFreeShippingThreshold();

/** Shared FAQ copy for /faq and Contact. */
export const faqs: FaqItem[] = [
  {
    id: "longevity",
    q: "How long do your products last?",
    a: "Our artisan soaps last 4–6 weeks with daily use when kept in a dry soap dish between uses. Shampoos should be used within 12 months of opening.",
  },
  {
    id: "sensitive-skin",
    q: "Are your products safe for sensitive skin?",
    a: "Yes — we formulate with sensitive skin in mind and avoid common irritants like sulfates, parabens, and synthetic fragrances. We always recommend a patch test before first use.",
  },
  {
    id: "shipping",
    q: "What is your shipping policy?",
    a: `We offer free delivery on orders over ${freeDelivery}. Standard shipping takes 3–5 business days within Pakistan. Cash on Delivery is available — pay when your order arrives.`,
  },
  {
    id: "returns",
    q: "What is your return policy?",
    a: "We stand by our products. If you're not satisfied, contact us within 30 days of delivery for a full refund or exchange. Products must be at least 75% unused.",
  },
  {
    id: "cod",
    q: "Do you offer Cash on Delivery?",
    a: "Yes. COD is our default payment option across Pakistan. We confirm every order by WhatsApp or phone before dispatch so you know exactly what is coming.",
  },
  {
    id: "cruelty-free",
    q: "Do you test on animals?",
    a: "Never. Semzi is 100% cruelty-free. We never test on animals, and we only work with suppliers who share this commitment.",
  },
  {
    id: "inci",
    q: "What does INCI mean on your labels?",
    a: "INCI stands for International Nomenclature of Cosmetic Ingredients — the standard system for listing ingredients on cosmetic products. We list every ingredient in INCI format for full transparency.",
  },
  {
    id: "which-soap",
    q: "Which soap is right for my skin?",
    a: "It depends on your skin type and concerns. Visit our Which soap is right for me? guide for dry, oily, sensitive, and combination recommendations — or message us on WhatsApp for a personal pick.",
  },
];
