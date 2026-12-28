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
    a: "Our artisan soap lasts depends on daily use when kept in a dry soap dish between uses. Shampoos should be used with 12 months of opening.",
  },
  {
    id: "sensitive-skin",
    q: "Are your products safe for sensitive skin?",
    a: "Our products are made to be gentle, with every ingredient listed so you can check what suits you. Everyone's skin is different, so we suggest patch-testing before first use. If irritation occurs, stop using the product.",
  },
  {
    id: "shipping",
    q: "What is your shipping policy?",
    a: `We offer free delivery on orders over ${freeDelivery}. Standard shipping takes 3–5 business days within Pakistan. Cash on Delivery is available — pay when your order arrives.`,
  },
  {
    id: "returns",
    q: "What is your return policy?",
    a: "Unopened products can be exchanged within 7 days of delivery. Return shipping is paid by the customer unless the item is damaged or incorrect.",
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
    a: "Start with how you want to feel. Hydrating Glycerin Bars are for a soft, creamy body cleanse, Botanical Edits are made for extra dry or delicate skin, and Radiance Cream Soap is for the face. If your skin is sensitive, patch-test first. We're also happy to help you choose: message us on WhatsApp and we'll suggest a bar.",
  },
];
