import type { Metadata } from "next";
import { getProductBySlug } from "@/lib/products";
import {
  absoluteUrl,
  pageMetadata,
  truncateMeta,
  truncateTitle,
} from "@/lib/seo";

type Props = {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: Pick<Props, "params">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  const description = truncateMeta(
    product.tagline
      ? `${product.tagline} ${product.description}`
      : product.description
  );

  return {
    ...pageMetadata({
      title: truncateTitle(product.name),
      description,
      path: `/product/${product.slug}`,
      image: product.images[0],
    }),
    openGraph: {
      title: `${truncateTitle(product.name)} | Semzi`,
      description,
      url: absoluteUrl(`/product/${product.slug}`),
      type: "website",
      images: product.images[0]
        ? [
            {
              url: absoluteUrl(product.images[0]),
              alt: `${product.name} handmade Semzi soap`,
            },
          ]
        : undefined,
    },
  };
}

export default function ProductLayout({ children }: Props) {
  return <>{children}</>;
}
