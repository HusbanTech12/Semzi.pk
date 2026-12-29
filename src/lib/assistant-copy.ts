export type AssistantFaq = {
  q: string;
  a: string;
};

export const ASSISTANT_WELCOME =
  "Hi, I'm Semzi's assistant. Ask me about our soaps, hair care, ingredients or orders. If you'd like a person, message us on WhatsApp.";

/** Approved assistant answers. Keep wording aligned with client copy. */
export const assistantFaqs: AssistantFaq[] = [
  {
    q: "What makes Semzi different?",
    a: "We believe skincare can be simple. Inspired by the way soap was made in the past, our hydrating bars cleanse gently and leave skin feeling soft, comfortable and cared for, without a ten-step routine. Our face cleanser works the same way: one gentle step, nothing extra.",
  },
  {
    q: "Help me choose a soap.",
    a: "Start with how you want to feel. Hydrating Glycerin Bars are for a soft, creamy body cleanse. Botanical Edits are made for extra dry or delicate skin. Radiance Cream Soap is for the face. Patch-test first if your skin is sensitive.",
  },
  {
    q: "What's in your Hair Rituals?",
    a: "Three sulfate-free shampoos: Clarity is an anti-dandruff shampoo, Balance is for oily or combination scalps, and Restore is for dry and damaged hair. Each is formulated with extra care and precision and the full ingredient list is on each product page.",
  },
  {
    q: "Are your products sulfate-free?",
    a: "Our shampoos are sulfate-free and made with gentle, coconut-derived cleansers.",
  },
  {
    q: "Are your soaps natural?",
    a: "They're made with plant-derived ingredients such as coconut and castor oil, plus a few functional additives for stability. We list everything on the label so you can see exactly what's in it.",
  },
  {
    q: "Can I use the soap on my face?",
    a: "Radiance Cream Soap is made for facial use. Our glycerin bars and botanical bars are made for the body.",
  },
  {
    q: "Do you test on animals?",
    a: "No. We never test on animals.",
  },
  {
    q: "Can I gift your products?",
    a: "Yes. Duo, Trio and Discovery sets are made for gifting.",
  },
  {
    q: "How long will my order take?",
    a: "We deliver across Pakistan, usually within 5-7 days. Delivery is free on orders from PKR 2,500, and Cash on Delivery is available.",
  },
  {
    q: "What if my order arrives damaged?",
    a: "Message us on WhatsApp.",
  },
  {
    q: "I have sensitive skin. What should I do?",
    a: "Patch-test before first use and stop using the product if irritation occurs. Every ingredient is listed on the product page so you can check what suits you. For personal advice, message us on WhatsApp.",
  },
];

export const ASSISTANT_STARTERS = assistantFaqs.map((item) => item.q);

function normalizeQuestion(value: string) {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function matchAssistantFaq(question: string): string | null {
  const needle = normalizeQuestion(question);
  if (!needle) return null;
  const match = assistantFaqs.find((item) => normalizeQuestion(item.q) === needle);
  return match?.a ?? null;
}

export function remainingAssistantQuestions(asked: string[]): string[] {
  const askedSet = new Set(asked.map(normalizeQuestion).filter(Boolean));
  return assistantFaqs
    .map((item) => item.q)
    .filter((question) => !askedSet.has(normalizeQuestion(question)));
}
