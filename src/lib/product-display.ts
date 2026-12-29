/** Storefront badge / weight helpers for product cards & PDP. */

export type StorefrontBadge = "Best Seller" | "New" | "Gift" | "Sale";

const BADGE_MAP: Record<string, StorefrontBadge> = {
  bestseller: "Best Seller",
  "best seller": "Best Seller",
  new: "New",
  gift: "Gift",
  sale: "Sale",
};

/** Normalize catalog badges to the Phase 4 taxonomy; drop marketing fluff. */
export function normalizeBadge(badge?: string | null): StorefrontBadge | undefined {
  if (!badge) return undefined;
  return BADGE_MAP[badge.trim().toLowerCase()];
}

export function formatWeightGrams(grams?: number | null): string | undefined {
  if (!grams || grams <= 0) return undefined;
  return `${grams} g`;
}

export function formatVolumeMl(ml?: number | null): string | undefined {
  if (!ml || ml <= 0) return undefined;
  return `${ml} ml`;
}

export function formatProductSize(product: {
  weightGrams?: number | null;
  volumeMl?: number | null;
}): string | undefined {
  return formatVolumeMl(product.volumeMl) ?? formatWeightGrams(product.weightGrams);
}
