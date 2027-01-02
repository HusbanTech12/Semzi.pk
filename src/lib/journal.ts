export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingMinutes: number;
  coverImage: string;
  coverAlt: string;
  collectionSlugs?: string[];
  tags: string[];
  body: string[];
};

/**
 * Editorial journal — biweekly target. Add posts here until a CMS is ready.
 * Never invent customer reviews inside journal content.
 */
export const journalPosts: JournalPost[] = [
  {
    slug: "why-glycerin-bars-feel-different",
    title: "Why glycerin bars feel different on dry skin",
    excerpt:
      "A short guide to humectant cleansers, rinse feel, and how Semzi glycerin bars fit a Pakistan winter routine.",
    publishedAt: "2026-03-01",
    readingMinutes: 4,
    coverImage: "/images/products-img/collections/hydrating-glycerin-bars-wide.jpg",
    coverAlt: "Semzi hydrating glycerin soap bars",
    collectionSlugs: ["hydrating-glycerin-bars"],
    tags: ["ingredients", "winter"],
    body: [
      "Glycerin is a humectant — it helps skin hold onto water while you cleanse. That is why a well-made glycerin bar can feel softer than a typical detergent-heavy wash, especially in dry seasons.",
      "Semzi hydrating glycerin bars are small-batch and ingredient-forward. We keep formulas simple and skin-friendly, with full INCI on every product page so you can read what goes on your skin.",
      "If your skin feels tight after washing, start with a gentle glycerin bar, lukewarm water, and a light moisturizer while skin is still slightly damp. For scent and skin-type picks, message us on WhatsApp.",
    ],
  },
  {
    slug: "cash-on-delivery-what-to-expect",
    title: "Cash on Delivery: what to expect with Semzi",
    excerpt:
      "How COD works on semzi.store — confirmation by WhatsApp, packing, and when free delivery kicks in.",
    publishedAt: "2026-03-15",
    readingMinutes: 3,
    coverImage: "/images/pages/contact-studio-still.png",
    coverAlt: "Semzi studio packaging still life",
    tags: ["shipping", "cod"],
    body: [
      "Cash on Delivery is our default payment method because it matches how many customers in Pakistan prefer to shop online. You place the order, we confirm by WhatsApp or phone, then you pay when the parcel arrives.",
      `Orders over PKR 2,500 qualify for free delivery. Below that threshold, a flat courier fee applies — totals are always shown in PKR before you place the order.`,
      "Guest checkout is welcome. Creating an account is optional and mainly helps you find past orders later.",
    ],
  },
  {
    slug: "building-a-simple-hair-ritual",
    title: "Building a simple hair ritual (without harsh extras)",
    excerpt:
      "How to choose between clarifying, balancing, and keratin-soft Semzi hair washes — and when subscribe-and-save makes sense.",
    publishedAt: "2026-04-01",
    readingMinutes: 5,
    coverImage: "/images/products-img/collections/hair-rituals-wide.jpg",
    coverAlt: "Semzi hair ritual products",
    collectionSlugs: ["hair-rituals"],
    tags: ["hair", "routine"],
    body: [
      "Hair needs change with weather, hard water, and how often you wash. Semzi Hair Rituals are sulfate-free formulas aimed at specific scalp and length concerns — clarifying for flakes, balancing for oil, keratin-soft for dryness.",
      "Use lukewarm water, massage the scalp, and rinse thoroughly. If you reorder the same wash every month, note subscribe-and-save on the product page — we will confirm cadence on WhatsApp before the next dispatch.",
      "Pairing a gentle body bar with your hair wash keeps the whole shower ritual coherent. Explore Hair Rituals and Glycerin Bars from the collections page.",
    ],
  },
];

export function getJournalPosts(): JournalPost[] {
  return [...journalPosts].sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : -1
  );
}

export function getJournalPost(slug: string): JournalPost | undefined {
  return journalPosts.find((p) => p.slug === slug);
}
