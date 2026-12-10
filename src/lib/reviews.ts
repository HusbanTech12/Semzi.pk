import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { products, reviews } from "@/db/schema";

export type PublicReview = {
  id: number;
  productId: number;
  productName: string | null;
  productSlug: string | null;
  displayName: string;
  rating: number;
  body: string | null;
  verifiedPurchase: boolean;
  createdAt: Date;
};

/**
 * Only published, verified-or-admin-approved reviews.
 * Never invent ratings for UI — empty list means show UGC CTA instead.
 */
export async function getPublishedReviews(limit = 12): Promise<PublicReview[]> {
  try {
    const rows = await db
      .select({
        id: reviews.id,
        productId: reviews.productId,
        productName: products.name,
        productSlug: products.slug,
        displayName: reviews.displayName,
        rating: reviews.rating,
        body: reviews.body,
        verifiedPurchase: reviews.verifiedPurchase,
        createdAt: reviews.createdAt,
      })
      .from(reviews)
      .leftJoin(products, eq(reviews.productId, products.id))
      .where(eq(reviews.isPublished, true))
      .orderBy(desc(reviews.createdAt))
      .limit(limit);

    return rows.map((r) => ({
      id: r.id,
      productId: r.productId,
      productName: r.productName,
      productSlug: r.productSlug,
      displayName: r.displayName?.trim() || "Semzi customer",
      rating: r.rating,
      body: r.body,
      verifiedPurchase: Boolean(r.verifiedPurchase),
      createdAt: r.createdAt,
    }));
  } catch (err) {
    console.error("getPublishedReviews failed:", err);
    return [];
  }
}

export async function getProductRatingSummary(productId: number): Promise<{
  average: number;
  count: number;
} | null> {
  try {
    const [row] = await db
      .select({
        average: sql<number>`avg(${reviews.rating})::float`,
        count: sql<number>`count(*)::int`,
      })
      .from(reviews)
      .where(
        and(eq(reviews.productId, productId), eq(reviews.isPublished, true))
      );

    if (!row || !row.count) return null;
    return {
      average: Math.round(Number(row.average) * 10) / 10,
      count: Number(row.count),
    };
  } catch {
    return null;
  }
}
