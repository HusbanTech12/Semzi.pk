import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import JsonLd from "@/components/JsonLd";
import {
  getAllProducts,
  getProductBySlug,
  type ProductResult,
} from "@/lib/db-queries";
import { productJsonLd } from "@/lib/seo";
import type { Product } from "@/lib/products";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

function toProduct(result: ProductResult): Product {
  return {
    id: result.id,
    variantId: result.variantId,
    slug: result.slug,
    name: result.name,
    category: result.category,
    description: result.description,
    priceCents: result.priceCents,
    compareAtPriceCents: result.compareAtPriceCents,
    ingredients: result.ingredients,
    howToUse: result.howToUse,
    caution: result.caution,
    images: result.images.length
      ? result.images
      : ["/images/products-img/collections/hydrating-glycerin-bars.webp"],
    badge: result.badge,
    tagline: result.tagline,
    collection: result.collection,
    skinConcern: result.skinConcern,
    weightGrams: result.weightGrams,
    volumeMl: result.volumeMl,
    rating: result.rating,
    pairsWithSlugs: result.pairsWithSlugs,
    bundleIncludes: result.bundleIncludes,
    inStock: result.inStock,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [result, allResults] = await Promise.all([
    getProductBySlug(slug),
    getAllProducts(),
  ]);

  if (!result) notFound();

  const product = toProduct(result);
  const catalogProducts = allResults.map(toProduct);

  const fromSlugs = (product.pairsWithSlugs ?? [])
    .map((s) => catalogProducts.find((p) => p.slug === s))
    .filter(
      (p): p is Product => p !== undefined && p.id !== product.id
    );
  const relatedProducts =
    fromSlugs.length > 0
      ? fromSlugs.slice(0, 4)
      : catalogProducts
          .filter(
            (p) => p.collection === product.collection && p.id !== product.id
          )
          .slice(0, 4);

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <ProductDetailClient
        key={product.slug}
        product={product}
        relatedProducts={relatedProducts}
        catalogProducts={catalogProducts}
      />
    </>
  );
}
