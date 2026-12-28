import { getAllProducts, getFeaturedProducts } from "@/lib/db-queries";
import FeaturedProductsClient from "./FeaturedProductsClient";

export const dynamic = "force-dynamic";

const COUNT = 4;

const BEST_SELLER_SLUGS = [
  "beach-soap",
  "radiance",
  "nourish-goat-milk-aloe",
  "clarity",
] as const;

export default async function FeaturedProducts() {
  const [featuredFromDb, allProducts] = await Promise.all([
    getFeaturedProducts(),
    getAllProducts(),
  ]);

  const inStock = allProducts.filter((p) => p.inStock);
  const byBadge = (labels: string[]) =>
    inStock.filter((p) =>
      labels.includes((p.badge ?? "").toLowerCase())
    );

  const seen = new Set<string>();
  const featured = [];

  for (const slug of BEST_SELLER_SLUGS) {
    const match = inStock.find((p) => p.slug === slug && !seen.has(p.slug));
    if (!match) continue;
    seen.add(match.slug);
    featured.push(match);
  }

  if (featured.length < COUNT) {
    const fallback = [
      ...byBadge(["bestseller", "best seller"]),
      ...byBadge(["new", "sale", "gift"]),
      ...featuredFromDb.filter((p) => p.inStock),
      ...inStock.filter((p) => p.category !== "Gift Set"),
    ];

    for (const product of fallback) {
      if (featured.length >= COUNT) break;
      if (
        seen.has(product.slug) ||
        product.slug === "sea-voyage-soap" ||
        product.slug === "sea-voyage"
      ) {
        continue;
      }
      seen.add(product.slug);
      featured.push(product);
    }
  }

  return <FeaturedProductsClient featured={featured} />;
}
