/** Long-form collection intros + buying guidance + FAQ for Phase 5.7 */

export type CollectionSeoContent = {
  intro: string;
  buyingGuide: string;
  faqs: { q: string; a: string }[];
};

export const collectionSeo: Record<string, CollectionSeoContent> = {
  "hydrating-glycerin-bars": {
    intro:
      "Hydrating Glycerin Bars are Semzi's coastal body edit: hand-poured bars with a cream-like lather that cleanses without stripping the skin. Each scent tells a story, made with skin-friendly ingredients and formulated in Pakistan.",
    buyingGuide:
      "Find your bar. Choose by the mood you love: fresh and airy, warm and seaside, or soft and floral. For gifting, a set arrives ready to give. Keep your bar on a dry dish between uses to help it last longer.",
    faqs: [
      {
        q: "Are glycerin bars good for sensitive skin?",
        a: "Glycerin is a gentle, moisture-drawing ingredient, and our bars are made to cleanse without stripping. Every skin is different, so we suggest patch-testing before first use, and please stop using the bar if irritation occurs. Every ingredient is listed on the product page.",
      },
      {
        q: "How do I make my bar last longer?",
        a: "Keep it on a well-drained soap dish and away from direct water between uses.",
      },
      {
        q: "Can I use it on my face?",
        a: "Our glycerin bars are made for body use. For your face, try Radiance Cream Soap, which is made for facial use.",
      },
    ],
  },
  "botanical-edits": {
    intro:
      "Botanical Edits is Semzi’s calm, plant-forward soap series for people who want a mild, nourishing cleanse. The hero bar blends goat milk and aloe vera for dry or delicate skin, with a creamy lather that leaves skin feeling comforted.",
    buyingGuide:
      "Choose Goat Milk & Aloe Vera Soap if your skin feels extra dry, delicate, or easily stripped by harsh cleansers. Use as a body bar with a gentle massage, then rinse well. Note: contains dairy-derived ingredients. Patch-test before first use.",
    faqs: [
      {
        q: "Can I use Botanical Edits on my face?",
        a: "Our Botanical Edit bars are made as body bars, and Radiance Cream Soap is the one made for facial use. Avoid contact with eyes, patch-test before first use, and stop using the product if irritation occurs.",
      },
      {
        q: "Does it contain dairy?",
        a: "Yes — Caprae Lac (goat milk). Skip this bar if you avoid dairy-derived ingredients.",
      },
      {
        q: "Can I gift Botanical Edits?",
        a: "Yes. Pair with a glycerin Duo or a hair ritual for a thoughtful set.",
      },
    ],
  },
  "radiance-cream-soap": {
    intro:
      "Radiance is Semzi's brightening wash ritual, designed to leave facial skin feeling fresh, soft and refined. Formulated with niacinamide and botanical extracts, it cleanses without stripping while helping to improve the look of dullness and uneven tone. Made for busy lives and hectic routines, it keeps your skincare simple: one gentle step, done in under a minute.",
    buyingGuide:
      "Apply a pea-size amount on damp skin, massage for about 30 seconds, and rinse. Ideal when skin looks dull or uneven. Follow with your usual moisturizer. For body-only needs, browse Hydrating Glycerin Bars instead.",
    faqs: [
      {
        q: "Is Radiance only for the face?",
        a: "It is formulated as a cream soap suitable for face cleansing; many also use it on neck and décolletage.",
      },
      {
        q: "Will it lighten skin dramatically?",
        a: "It is designed to support a brighter, more even-looking complexion with gentle cleansing — not a medical bleaching treatment.",
      },
    ],
  },
  "hair-rituals": {
    intro:
      "Hair Rituals brings Semzi’s handmade ethos to wash-off scalp and hair care. Clarity is an anti-dandruff shampoo, Balance is for oily or combination scalps, and Restore is for dry and damaged hair — with botanicals and conditioning extracts you can read on the label.",
    buyingGuide:
      "Choose Clarity as an anti-dandruff shampoo, Balance for oily or combination scalp, and Restore for dry and damaged hair. Massage into wet hair, rinse thoroughly, and repeat if needed. Avoid eyes; keep out of reach of children.",
    faqs: [
      {
        q: "Are Hair Rituals sulfate-free?",
        a: "Yes — they are handcrafted sulfate-free wash-off rituals.",
      },
      {
        q: "How often should I use them?",
        a: "Most people use 2–4 times weekly depending on scalp oiliness. Adjust to how your hair feels.",
      },
    ],
  },
  "gift-sets": {
    intro:
      "Gift-ready sets of Semzi's hand-poured glycerin bars, made to be shared. Choose a Duo, Trio or Discovery set and let someone explore a few favorites without guessing. Perfect for Eid, weddings, hostess gifts, or a first introduction to Semzi.",
    buyingGuide:
      "Pick Duo for a compact gift, Trio for a fuller ritual, and Discovery when you want five bars. Open a set, choose the glycerin bars you want, and they go into the cart at the set price.",
    faqs: [
      {
        q: "Are set prices fixed?",
        a: "Set pricing follows the live Duo / Trio / Discovery rules on glycerin bars. Final margins may update when Semzi confirms the cost sheet.",
      },
      {
        q: "Can I customize which bars go in a set?",
        a: "Yes. Open a Duo, Trio, or Discovery set and choose the glycerin bars you want, including repeats. Those bars go into your cart, and set pricing applies automatically.",
      },
    ],
  },
};

export function getCollectionSeo(slug: string): CollectionSeoContent | undefined {
  return collectionSeo[slug];
}
