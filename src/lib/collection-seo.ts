/** Long-form collection intros + buying guidance + FAQ for Phase 5.7 */

export type CollectionSeoContent = {
  intro: string;
  buyingGuide: string;
  faqs: { q: string; a: string }[];
};

export const collectionSeo: Record<string, CollectionSeoContent> = {
  "hydrating-glycerin-bars": {
    intro:
      "Hydrating Glycerin Bars are Semzi’s coastal body edit — hand-poured bars with a cream-like lather that cleanses without stripping. Each scent tells a shoreline story, from Beach and Coral to Cloud, Sea Voyage, and Flora, while staying true to simple, skin-friendly ingredients and full INCI transparency. Formulated in Pakistan and priced in PKR, these bars suit dry, sensitive, normal, and oily skin depending on the scent you choose. Shop single bars or build a Duo, Trio, or Discovery set with live set pricing, Cash on Delivery, and free delivery from PKR 2,500.",
    buyingGuide:
      "Start with Beach or Coral if skin feels dry or sensitive; choose Sea Voyage or Cloud for a fresher, lighter rinse; pick Flora for a petal-soft everyday bar. For gifts, add a Duo or Trio set. Keep bars on a dry dish between uses so they last longer.",
    faqs: [
      {
        q: "Are glycerin bars good for sensitive skin?",
        a: "Yes — Beach and Coral are especially gentle. Discontinue if irritation occurs, and always patch-test new scents.",
      },
      {
        q: "How do Duo / Trio / Discovery prices work?",
        a: "Two, three, or five Hydrating Glycerin Bars in your cart unlock set pricing automatically at checkout (illustrative PDF tiers, pending final cost sheet).",
      },
      {
        q: "Do you offer Cash on Delivery?",
        a: "Yes. COD is the default. We confirm by WhatsApp or phone before dispatch.",
      },
    ],
  },
  "botanical-edits": {
    intro:
      "Botanical Edits is Semzi’s calm, plant-forward soap series for people who want a mild, nourishing cleanse. The hero bar blends goat milk and aloe vera for dry or delicate skin, with a creamy lather that leaves skin feeling comforted rather than tight. Like every Semzi product, you get honest ingredient lists, handmade small-batch care, PKR pricing, and Cash on Delivery across Pakistan. Pair a Botanical Edit with a glycerin bar or hair ritual when building a gift, and unlock free delivery once your cart reaches PKR 2,500.",
    buyingGuide:
      "Choose Goat Milk & Aloe Vera Soap if skin is dry, delicate, or easily stripped by harsh cleansers. Use as a face or body bar with a gentle massage, then moisturize. Note: contains dairy-derived ingredients.",
    faqs: [
      {
        q: "Is goat milk soap suitable for the face?",
        a: "Many customers use it as a gentle face and body cleanse. Avoid eyes and stop if irritation occurs.",
      },
      {
        q: "Does it contain dairy?",
        a: "Yes — Caprae Lac (goat milk). Skip this bar if you avoid dairy-derived ingredients.",
      },
      {
        q: "Can I gift Botanical Edits?",
        a: "Yes. Pair with a glycerin Duo or a hair ritual for a thoughtful set, paid COD if you prefer.",
      },
    ],
  },
  "radiance-cream-soap": {
    intro:
      "Radiance Cream Soap is Semzi’s brightening wash ritual — a creamy, pH-aware cleanse designed to leave skin feeling fresh, soft, and refined. Built around a carefully balanced blend that includes niacinamide and botanical extracts, it targets the look of dullness and uneven tone without harsh stripping. Handmade in Pakistan with transparent INCI, sold in PKR, and available with Cash on Delivery. Use as your evening face wash or a spa-style body cleanse, then explore glycerin bars and hair rituals to complete the cart for free delivery from PKR 2,500.",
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
      {
        q: "What payment methods work?",
        a: "Cash on Delivery is default; JazzCash, Easypaisa, and bank transfer are also offered at checkout.",
      },
    ],
  },
  "hair-rituals": {
    intro:
      "Hair Rituals brings Semzi’s handmade ethos to wash-off scalp and hair care. Clarity, Balance, and Restore are sulfate-free formulas shaped for flake-prone, oily, or dry and damaged hair — with botanicals and conditioning extracts you can read on the label. Priced in PKR with Cash on Delivery and optional WhatsApp order help, these rituals pair well with glycerin bars for a full bath-to-hair gift. Free delivery starts at PKR 2,500, so many shoppers add a soap bar or set alongside their shampoo ritual.",
    buyingGuide:
      "Choose Clarity for flake-prone scalp, Balance for oily or combination scalp, and Restore for dry or damaged lengths. Massage into wet hair, rinse thoroughly, and repeat if needed. Avoid eyes; keep out of reach of children.",
    faqs: [
      {
        q: "Are Hair Rituals sulfate-free?",
        a: "Yes — they are handcrafted sulfate-free wash-off rituals. Always check the INCI list on the product page.",
      },
      {
        q: "How often should I use them?",
        a: "Most people use 2–4 times weekly depending on scalp oiliness. Adjust to how your hair feels.",
      },
      {
        q: "Can I order on WhatsApp?",
        a: "Yes. Use the WhatsApp CTA on the product page or cart assist — we confirm COD before dispatch.",
      },
    ],
  },
  "gift-sets": {
    intro:
      "Gift Sets make it easy to share Semzi’s coastal glycerin edit. The Glycerin Bar Duo, Trio, and Discovery Set bundle bestsellers at live set prices (PKR 1,299 / 1,899 / 2,999) so recipients can explore Beach, Coral, Cloud, and more without guessing. Every set expands into real bars in the cart with Cash on Delivery, WhatsApp confirmation, and free delivery once the order clears PKR 2,500. Ideal for Eid, weddings, hostess gifts, or a first introduction to handmade natural soap from Pakistan.",
    buyingGuide:
      "Pick Duo for a compact gift, Trio for a fuller ritual, and Discovery when you want the complete coastal five. Sets add the included bars to cart automatically — review scent notes on each bar page if the recipient has preferences.",
    faqs: [
      {
        q: "Are set prices fixed?",
        a: "Set pricing follows the live Duo / Trio / Discovery rules on glycerin bars. Final margins may update when Semzi confirms the cost sheet.",
      },
      {
        q: "Can I customize which bars go in a set?",
        a: "Preset compositions ship via the gift-set products; or build your own mix of glycerin bars in the cart to unlock the same set tiers.",
      },
      {
        q: "Is COD available on gift sets?",
        a: "Yes. Cash on Delivery is available, and we confirm by WhatsApp or phone before dispatch.",
      },
    ],
  },
};

export function getCollectionSeo(slug: string): CollectionSeoContent | undefined {
  return collectionSeo[slug];
}
