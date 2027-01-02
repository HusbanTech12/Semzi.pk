export interface Product {
  id: number;
  /** Real `product_variants.id` when known (from DB). */
  variantId?: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  priceCents: number;
  compareAtPriceCents?: number;
  ingredients: string[];
  howToUse: string;
  caution: string;
  images: string[];
  badge?: string;
  tagline?: string;
  collection?: string;
  skinConcern?: string[];
  /** Bar / bottle net weight for cards (e.g. 150). */
  weightGrams?: number;
  /** Bottle volume for hair care (e.g. 300). */
  volumeMl?: number;
  /** Optional verified rating — never invent. */
  rating?: { average: number; count: number };
  /** Complementary product slugs for PDP “Pairs well with”. */
  pairsWithSlugs?: string[];
  /**
   * Gift-set size + default bar mix. Shoppers pick this many glycerin bars
   * on the PDP; ATC adds the chosen bars so Duo / Trio / Discovery pricing applies.
   */
  bundleIncludes?: string[];
  inStock: boolean;
}

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  heroImageUrl: string;
  accent: string;
  productSlugs: string[];
  /** Short skin / use tag for collection tiles (audit §3). */
  skinType?: string;
}

export const products: Product[] = [
  {
    id: 1,
    slug: "beach-soap",
    name: "Beach Soap",
    category: "Artisan Soap",
    description:
      "A soft mineral-coastal glycerin bar with a cream-like lather — made for dry and sensitive skin that wants a calm, spa-clean rinse without harsh stripping.",
    priceCents: 69900,
    ingredients: [
      "Aqua (Water)",
      "Cocos Nucifera (Coconut) Oil",
      "Ricinus Communis (Castor) Seed Oil",
      "Stearic Acid",
      "Lauric Acid",
      "Propylene Glycol",
      "Sucrose",
      "Sodium Hydroxide",
      "Tetrasodium EDTA",
    ],
    howToUse:
      "Lather in water. Massage gently onto skin. Rinse thoroughly. For external use only.",
    caution:
      "For external use only. Avoid contact with eyes. Discontinue use if irritation occurs. Store in a cool, dry place.",
    images: ["/images/products-img/beach-soap/01-packshot.webp"],
    badge: "Bestseller",
    tagline: "Carry the Beach Home",
    collection: "Hydrating Glycerin Bars",
    skinConcern: ["dry", "sensitive"],
    weightGrams: 150,
    pairsWithSlugs: ["clarity", "nourish-goat-milk-aloe", "coral-soap"],
    inStock: true,
  },
  {
    id: 2,
    slug: "clarity",
    name: "Clarity",
    category: "Hair Ritual",
    description:
      "Handcrafted and sulfate-free. This clarifying formula targets dandruff at the source, soothing the scalp while gently cleansing — leaving hair clean, flake-free, and refreshed from root to tip. With argan oil & natural extracts.",
    priceCents: 149900,
    ingredients: [
      "Aqua (Water)",
      "Sodium Cocoyl Isethionate",
      "Cocamidopropyl Betaine",
      "Decyl Glucoside",
      "Cetyl Alcohol",
      "Glycerin",
      "Panthenol",
      "Hydrolyzed Keratin",
      "Hydrolyzed Wheat Protein",
      "Polyquaternium-7",
      "Hydrolyzed Silk",
      "Rosmarinus Officinalis (Rosemary) Leaf Extract",
      "Vitis Vinifera (Grape) Seed Extract",
      "Argania Spinosa Kernel Oil",
      "Zinc Pyrithione",
      "Tocopherol",
      "Parfum",
      "Preservative",
    ],
    howToUse:
      "Apply to wet hair, gently massage into scalp and lengths, then rinse thoroughly. Repeat if desired.",
    caution:
      "For external use only. Avoid contact with eyes. Keep out of reach of children. Store in a cool, dry place.",
    images: [
      "/images/products-img/clarity/01-packshot.webp",
      "/images/products-img/clarity/02-angle.webp",
      "/images/products-img/clarity/03-hand-size.webp",
      "/images/products-img/clarity/04-group.webp",
      "/images/products-img/clarity/05-inci.webp",
    ],
    badge: "New",
    tagline: "Anti-dandruff shampoo",
    collection: "Hair Rituals",
    skinConcern: ["oily", "normal"],
    volumeMl: 300,
    pairsWithSlugs: ["beach-soap", "balance", "radiance"],
    inStock: true,
  },
  {
    id: 3,
    slug: "sea-voyage-soap",
    name: "Sea Voyage Soap",
    category: "Artisan Soap",
    description:
      "A fresher marine glycerin cleanse with a refined lather — ideal when skin feels congested or oily and you want a voyage-clean finish without a tight after-feel.",
    priceCents: 69900,
    ingredients: [
      "Aqua (Water)",
      "Cocos Nucifera (Coconut) Oil",
      "Ricinus Communis (Castor) Seed Oil",
      "Stearic Acid",
      "Lauric Acid",
      "Propylene Glycol",
      "Sucrose",
      "Sodium Hydroxide",
      "Tetrasodium EDTA",
    ],
    howToUse:
      "Lather in water. Massage gently onto skin focusing on problem areas. Rinse thoroughly.",
    caution:
      "For external use only. May be drying for very sensitive skin types. Discontinue use if irritation occurs.",
    images: ["/images/products-img/sea-voyage-soap/01-packshot.webp"],
    badge: "Bestseller",
    tagline: "Every Bar Tells a Voyage",
    collection: "Hydrating Glycerin Bars",
    skinConcern: ["oily", "acne-prone"],
    weightGrams: 150,
    pairsWithSlugs: ["balance", "cloud-soap", "radiance"],
    inStock: true,
  },
  {
    id: 4,
    slug: "balance",
    name: "Balance",
    category: "Hair Ritual",
    description:
      "Handcrafted and sulfate-free. This lightweight formula gently removes excess oil without over-stripping, leaving scalp refreshed, balanced, and hair feeling clean and light. With rosemary & licorice extract — for oily & combination scalp.",
    priceCents: 149900,
    ingredients: [
      "Aqua (Water)",
      "Sodium Cocoyl Isethionate",
      "Cocamidopropyl Betaine",
      "Decyl Glucoside",
      "Cetyl Alcohol",
      "Glycerin",
      "Panthenol",
      "Hydrolyzed Keratin",
      "Hydrolyzed Wheat Protein",
      "Polyquaternium-7",
      "Hydrolyzed Silk",
      "Rosmarinus Officinalis (Rosemary) Leaf Extract",
      "Glycyrrhiza Glabra (Licorice) Root Extract",
      "Vitis Vinifera (Grape) Seed Extract",
      "Tocopherol",
      "Parfum",
      "Preservative",
    ],
    howToUse:
      "Apply to wet hair, gently massage into scalp and lengths, then rinse thoroughly. Repeat if desired.",
    caution:
      "For external use only. Avoid contact with eyes. Keep out of reach of children. Store in a cool, dry place.",
    images: [
      "/images/products-img/balance/01-packshot.webp",
      "/images/products-img/balance/02-angle.webp",
    ],
    tagline: "Oily/combination scalp shampoo",
    collection: "Hair Rituals",
    skinConcern: ["oily", "normal"],
    volumeMl: 300,
    pairsWithSlugs: ["sea-voyage-soap", "clarity", "cloud-soap"],
    inStock: true,
  },
  {
    id: 5,
    slug: "coral-soap",
    name: "Coral Soap",
    category: "Artisan Soap",
    description:
      "A blush-toned glycerin bar with a soft, cushiony lather — gentle enough for sensitive days, with a quiet coastal warmth that feels like a rinse by the reef.",
    priceCents: 69900,
    ingredients: [
      "Aqua (Water)",
      "Cocos Nucifera (Coconut) Oil",
      "Ricinus Communis (Castor) Seed Oil",
      "Stearic Acid",
      "Lauric Acid",
      "Propylene Glycol",
      "Sucrose",
      "Sodium Hydroxide",
      "Tetrasodium EDTA",
    ],
    howToUse:
      "Lather in water. Massage gently onto skin using circular motions. Rinse thoroughly.",
    caution:
      "For external use only. Contains natural exfoliants. Avoid use on broken or irritated skin.",
    images: ["/images/products-img/coral-soap/01-packshot.webp"],
    tagline: "Where the Ocean Blushes",
    collection: "Hydrating Glycerin Bars",
    skinConcern: ["sensitive", "dry"],
    weightGrams: 150,
    pairsWithSlugs: ["nourish-goat-milk-aloe", "beach-soap", "restore"],
    inStock: true,
  },
  {
    id: 6,
    slug: "restore",
    name: "Restore",
    category: "Hair Ritual",
    description:
      "Handcrafted and sulfate-free. This gentle formula cleanses without stripping, restoring smoothness, shine, and natural bounce — leaving hair soft, manageable, and beautifully cared for. With keratin & natural extracts — for dry & damaged hair.",
    priceCents: 149900,
    ingredients: [
      "Aqua (Water)",
      "Sodium Cocoyl Isethionate",
      "Cocamidopropyl Betaine",
      "Decyl Glucoside",
      "Cetyl Alcohol",
      "Glycerin",
      "Panthenol",
      "Hydrolyzed Keratin",
      "Hydrolyzed Wheat Protein",
      "Polyquaternium-7",
      "Hydrolyzed Silk",
      "Rosmarinus Officinalis (Rosemary) Leaf Extract",
      "Vitis Vinifera (Grape) Seed Extract",
      "Argania Spinosa Kernel Oil",
      "Tocopherol",
      "Parfum",
      "Preservative",
    ],
    howToUse:
      "Apply to wet hair, gently massage into scalp and lengths, then rinse thoroughly. Repeat if desired.",
    caution:
      "For external use only. Avoid contact with eyes. Keep out of reach of children. Store in a cool, dry place.",
    images: [
      "/images/products-img/restore/01-packshot.webp",
      "/images/products-img/restore/02-angle.webp",
      "/images/products-img/restore/03-hand-size.webp",
      "/images/products-img/restore/04-packshot-alt.webp",
      "/images/products-img/restore/05-inci.webp",
      "/images/products-img/restore/06-inci-alt.webp",
    ],
    tagline: "Dry & damaged hair shampoo",
    collection: "Hair Rituals",
    skinConcern: ["dry", "damaged"],
    volumeMl: 300,
    pairsWithSlugs: ["coral-soap", "nourish-goat-milk-aloe", "flora-soap"],
    inStock: true,
  },
  {
    id: 7,
    slug: "cloud-soap",
    name: "Cloud Soap",
    category: "Artisan Soap",
    description:
      "An airy everyday glycerin bar with a cloud-soft lather — light enough for normal to oily skin, clean enough to feel like a blank-canvas rinse.",
    priceCents: 69900,
    ingredients: [
      "Aqua (Water)",
      "Cocos Nucifera (Coconut) Oil",
      "Ricinus Communis (Castor) Seed Oil",
      "Stearic Acid",
      "Lauric Acid",
      "Propylene Glycol",
      "Sucrose",
      "Sodium Hydroxide",
      "Tetrasodium EDTA",
    ],
    howToUse:
      "Lather in water. Massage onto skin. Rinse thoroughly. Follow with moisturizer.",
    caution:
      "For external use only. Avoid contact with eyes. May cause tingling sensation on sensitive skin.",
    images: ["/images/products-img/cloud-soap/01-packshot.webp"],
    badge: "New",
    tagline: "Above Everything. On Your Skin",
    collection: "Hydrating Glycerin Bars",
    skinConcern: ["normal", "oily"],
    weightGrams: 150,
    pairsWithSlugs: ["balance", "sea-voyage-soap", "radiance"],
    inStock: true,
  },
  {
    id: 8,
    slug: "flora-soap",
    name: "Flora Soap",
    category: "Artisan Soap",
    description:
      "A petal-soft glycerin bar with a floral-leaning cleanse — comforting for normal to dry skin that wants a gentle, garden-fresh finish.",
    priceCents: 69900,
    compareAtPriceCents: 89900,
    ingredients: [
      "Aqua (Water)",
      "Cocos Nucifera (Coconut) Oil",
      "Ricinus Communis (Castor) Seed Oil",
      "Stearic Acid",
      "Lauric Acid",
      "Propylene Glycol",
      "Sucrose",
      "Sodium Hydroxide",
      "Tetrasodium EDTA",
    ],
    howToUse: "Lather in water. Massage onto skin. Rinse thoroughly.",
    caution: "For external use only. Avoid contact with eyes.",
    images: ["/images/products-img/flora-soap/01-packshot.webp"],
    badge: "Sale",
    tagline: "From Petals to Your Palm",
    collection: "Hydrating Glycerin Bars",
    skinConcern: ["normal", "dry"],
    weightGrams: 150,
    pairsWithSlugs: ["restore", "nourish-goat-milk-aloe", "beach-soap"],
    inStock: true,
  },
  {
    id: 9,
    slug: "radiance",
    name: "Radiance Cream Soap",
    category: "Cream Soap",
    description:
      "This handcrafted brightening cream soap gently cleanses while helping to improve the appearance of dullness and uneven skin tone. Enriched with a carefully balanced blend of skin-conditioning ingredients, it supports a smoother, softer-looking complexion and enhances natural radiance. The rich, creamy lather leaves the skin feeling fresh, comfortable, and beautifully refined after every wash. pH 5.0.",
    priceCents: 119900,
    ingredients: [
      "Glycerin",
      "Sodium Cocoyl Isethionate",
      "Cocamidopropyl Betaine",
      "Niacinamide",
      "Alpha-Arbutin",
      "Glycyrrhiza Glabra (Licorice) Root Extract",
      "Camellia Sinensis Leaf Extract",
      "Allantoin",
      "Panthenol",
      "Sorbitol",
      "Disodium EDTA",
      "Preservative",
    ],
    howToUse:
      "Apply a small pea-size amount on damp face and massage gently for at least 30 seconds, then rinse with water.",
    caution:
      "For external use only. Avoid contact with eyes. Discontinue use if irritation occurs. Store in a cool, dry place.",
    images: [
      "/images/products-img/radiance/01-packshot.webp",
      "/images/products-img/radiance/02-hand-size.webp",
      "/images/products-img/radiance/03-lid.webp",
      "/images/products-img/radiance/04-inci.webp",
    ],
    badge: "New",
    tagline: "Creamy brightening cleanse for dull skin.",
    collection: "Radiance Cream Soap",
    skinConcern: ["dry", "normal", "sensitive"],
    weightGrams: 100,
    pairsWithSlugs: ["clarity", "cloud-soap", "flora-soap"],
    inStock: true,
  },
  {
    id: 10,
    slug: "nourish-goat-milk-aloe",
    name: "Goat Milk & Aloe Vera Soap",
    category: "Goat Milk & Aloe Vera Soap",
    description:
      "Handcrafted with goat milk and aloe vera, this gentle cleansing bar helps maintain skin moisture and softness. The creamy lather leaves the skin feeling smooth and comforted, while regular use supports a refined, healthy-looking appearance. Ideal for those who prefer a mild, nourishing cleanse for dry or delicate skin.",
    priceCents: 69900,
    ingredients: [
      "Aqua (Water)",
      "Cocos Nucifera (Coconut) Oil",
      "Ricinus Communis (Castor) Seed Oil",
      "Stearic Acid",
      "Lauric Acid",
      "Propylene Glycol",
      "Caprae Lac (Goat Milk)",
      "Aloe Barbadensis Leaf Juice",
      "Sodium Hydroxide",
      "Sucrose",
      "Disodium EDTA",
    ],
    howToUse:
      "Lather in water. Apply to skin in gentle circular motions. Rinse thoroughly. Follow with moisturizer.",
    caution:
      "For external use only. Avoid contact with eyes. Contains dairy-derived ingredients.",
    images: ["/images/products-img/nourish-goat-milk-aloe/01-packshot.webp"],
    badge: "Bestseller",
    tagline: "Goat milk + aloe for dry, delicate skin.",
    collection: "Botanical Edits",
    skinConcern: ["dry", "sensitive"],
    weightGrams: 110,
    pairsWithSlugs: ["coral-soap", "restore", "beach-soap"],
    inStock: true,
  },
  {
    id: 11,
    slug: "glycerin-duo",
    name: "Glycerin Bar Duo",
    category: "Gift Set",
    description:
      "Choose any two hydrating glycerin bars for bath, travel, or gifting. Duo set pricing applies automatically when both bars are in your cart.",
    priceCents: 129900,
    compareAtPriceCents: 139800,
    ingredients: [],
    howToUse: "Use each bar as a daily body cleanse. Keep on a dry dish between uses.",
    caution: "For external use only. Avoid contact with eyes.",
    images: [
      "/images/products-img/beach-soap/01-packshot.webp",
      "/images/products-img/coral-soap/01-packshot.webp",
    ],
    badge: "Gift",
    tagline: "Two bars. One set price — PKR 1,299.",
    collection: "Gift Sets",
    skinConcern: ["dry", "sensitive"],
    weightGrams: 300,
    bundleIncludes: ["beach-soap", "coral-soap"],
    pairsWithSlugs: ["clarity", "nourish-goat-milk-aloe"],
    inStock: true,
  },
  {
    id: 12,
    slug: "glycerin-trio",
    name: "Glycerin Bar Trio",
    category: "Gift Set",
    description:
      "Choose any three coastal glycerin bars for a fuller body ritual or a thoughtful gift. Trio set pricing applies in cart.",
    priceCents: 189900,
    compareAtPriceCents: 209700,
    ingredients: [],
    howToUse: "Rotate bars by mood or keep one at each sink. Lather, rinse, moisturize.",
    caution: "For external use only. Avoid contact with eyes.",
    images: [
      "/images/products-img/glycerin-trio/01-packshot.webp",
      "/images/products-img/collections/hydrating-glycerin-bars.webp",
    ],
    badge: "Gift",
    tagline: "Three bars. Set price — PKR 1,899.",
    collection: "Gift Sets",
    skinConcern: ["dry", "normal", "sensitive"],
    weightGrams: 450,
    bundleIncludes: ["beach-soap", "coral-soap", "cloud-soap"],
    pairsWithSlugs: ["restore", "radiance"],
    inStock: true,
  },
  {
    id: 13,
    slug: "discovery-set",
    name: "Discovery Set",
    category: "Gift Set",
    description:
      "Choose any five hydrating glycerin bars to explore the coastal edit — mix scents or repeat a favourite. Discovery set pricing applies in cart.",
    priceCents: 299900,
    compareAtPriceCents: 349500,
    ingredients: [],
    howToUse: "Sample each bar across a week, then keep your favourites in rotation.",
    caution: "For external use only. Avoid contact with eyes.",
    images: [
      "/images/products-img/discovery-set/01-packshot.webp",
      "/images/products-img/collections/gift-sets.webp",
    ],
    badge: "Gift",
    tagline: "Five bars. Full edit — PKR 2,999.",
    collection: "Gift Sets",
    skinConcern: ["dry", "normal", "oily", "sensitive"],
    weightGrams: 750,
    bundleIncludes: [
      "beach-soap",
      "coral-soap",
      "cloud-soap",
      "sea-voyage-soap",
      "flora-soap",
    ],
    pairsWithSlugs: ["clarity", "nourish-goat-milk-aloe"],
    inStock: true,
  },
];

export const collections: Collection[] = [
  {
    slug: "hydrating-glycerin-bars",
    name: "Hydrating Glycerin Bars",
    tagline: "Pure glycerin. Deeply hydrating. Nothing harsh.",
    description:
      "A collection of hand-poured glycerin bars, crafted for a cream-like lather that cleanses without stripping.",
    heroImageUrl: "/images/products-img/collections/hydrating-glycerin-bars.webp",
    accent: "#2E8D9E",
    skinType: "Dry & sensitive skin",
    productSlugs: [
      "coral-soap",
      "beach-soap",
      "flora-soap",
      "sea-voyage-soap",
      "cloud-soap",
    ],
  },
  {
    slug: "botanical-edits",
    name: "Botanical Edits",
    tagline: "Nature's calm. Botanical care.",
    description:
      "A focused edit of botanical soaps, crafted with nature's most nourishing ingredients — gentle, calming, and ideal for sensitive or delicate skin.",
    heroImageUrl: "/images/products-img/nourish-goat-milk-aloe/01-packshot.webp",
    accent: "#8E6A38",
    skinType: "Sensitive skin",
    productSlugs: ["nourish-goat-milk-aloe"],
  },
  {
    slug: "radiance-cream-soap",
    name: "Radiance Cream Soap",
    tagline: "Cleanse. Brighten. Glow.",
    description:
      "A brightening cream soap ritual — Cleanse. Brighten. Glow. — with niacinamide and botanical extracts for a luminous, comforted finish.",
    heroImageUrl: "/images/products-img/radiance/01-packshot.webp",
    accent: "#C9A36B",
    skinType: "Dull & uneven tone",
    productSlugs: ["radiance"],
  },
  {
    slug: "hair-rituals",
    name: "Hair Rituals",
    tagline: "Clarity. Balance. Restore.",
    description:
      "Wash-off hair rituals shaped with the same care as every Semzi bar — formulated with natural botanicals for every scalp type.",
    heroImageUrl: "/images/products-img/collections/hair-rituals.webp",
    accent: "#5C5146",
    skinType: "Scalp & hair",
    productSlugs: ["clarity", "balance", "restore"],
  },
  {
    slug: "gift-sets",
    name: "Gift Sets",
    tagline: "Duo. Trio. Discovery.",
    description:
      "Ready-to-gift glycerin sets with Duo, Trio, and Discovery pricing — mix coastal bars for bath, body, and sharing.",
    heroImageUrl: "/images/products-img/collections/gift-sets.webp",
    accent: "#C79A56",
    skinType: "Gifting",
    productSlugs: ["glycerin-duo", "glycerin-trio", "discovery-set"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** True for retired product photos that may still be stored in the DB or a saved cart. */
export function isLegacyProductImage(url: string): boolean {
  return url.startsWith("/images/products-img/") && !url.endsWith(".webp");
}

/** Catalog photos for a product slug, including shorter slugs used in the DB. */
export function getCatalogImages(slug: string): string[] {
  const product =
    getProductBySlug(slug) ??
    getProductBySlug(`${slug}-soap`) ??
    (slug === "goat-milk-aloe-soap"
      ? getProductBySlug("nourish-goat-milk-aloe")
      : undefined);
  return product?.images ?? [];
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getProductsByCollection(collectionSlug: string): Product[] {
  const collection = getCollectionBySlug(collectionSlug);
  if (!collection) return [];
  return collection.productSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));
}

export function getCollectionProductCount(collectionSlug: string): number {
  return getProductsByCollection(collectionSlug).length;
}

export const GLYCERIN_COLLECTION = "Hydrating Glycerin Bars";

export function giftSetBarCount(product: Product): number {
  return product.bundleIncludes?.length ?? 0;
}

export function getGlycerinBars(catalog: Product[]): Product[] {
  return catalog.filter(
    (item) =>
      item.collection === GLYCERIN_COLLECTION && !item.bundleIncludes?.length
  );
}

export function defaultGiftSetCounts(product: Product): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const slug of product.bundleIncludes ?? []) {
    counts[slug] = (counts[slug] ?? 0) + 1;
  }
  return counts;
}

export function selectedGiftSetCount(counts: Record<string, number>): number {
  return Object.values(counts).reduce((sum, qty) => sum + qty, 0);
}

/** Expand chosen gift-set bars, repeating a slug when quantity is above 1. */
export function expandGiftSetSelection(
  catalog: Product[],
  counts: Record<string, number>
): Product[] {
  const selected: Product[] = [];
  for (const bar of getGlycerinBars(catalog)) {
    const qty = counts[bar.slug] ?? 0;
    for (let i = 0; i < qty; i++) selected.push(bar);
  }
  return selected;
}

/** Expand a gift-set product into its default catalog bars. */
export function expandBundleProducts(product: Product): Product[] {
  if (!product.bundleIncludes?.length) return [product];
  return product.bundleIncludes
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));
}
