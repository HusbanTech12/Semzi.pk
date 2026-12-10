import type { Metadata } from "next";
import { getCollectionBySlug } from "@/lib/products";
import { getCollectionSeo } from "@/lib/collection-seo";
import { pageMetadata, truncateMeta, truncateTitle } from "@/lib/seo";

type Props = {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: Pick<Props, "params">): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return { title: "Collection not found" };

  const seo = getCollectionSeo(slug);
  const description = truncateMeta(
    seo?.intro ?? `${collection.tagline} ${collection.description}`
  );

  return pageMetadata({
    title: truncateTitle(collection.name),
    description,
    path: `/collections/${collection.slug}`,
    image: collection.heroImageUrl,
  });
}

export default function CollectionLayout({ children }: Props) {
  return <>{children}</>;
}
