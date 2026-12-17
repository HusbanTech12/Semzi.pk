import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import CollectionBanner from "@/components/CollectionBanner";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import FaqAccordion from "@/components/FaqAccordion";
import {
  getCollectionBySlug,
  getProductsByCollection,
  collections,
} from "@/lib/products";
import { getCollectionSeo } from "@/lib/collection-seo";
import { collectionJsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const collectionProducts = getProductsByCollection(slug);
  const otherCollections = collections.filter((c) => c.slug !== slug);
  const seo = getCollectionSeo(slug);
  const intro = seo?.intro ?? collection.description;
  const buyingGuide = seo?.buyingGuide;
  const faqs = (seo?.faqs ?? []).map((item, index) => ({
    id: `${slug}-faq-${index + 1}`,
    q: item.q,
    a: item.a,
  }));

  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          name: collection.name,
          slug: collection.slug,
          description: intro,
          heroImageUrl: collection.heroImageUrl,
        })}
      />
      <Navbar />
      <main className="pt-[calc(5rem+var(--announcement-offset,0px))]">
        <CollectionBanner
          name={collection.name}
          tagline={collection.tagline}
          imageUrl={collection.heroImageUrl}
          href="/shop"
        />

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div data-scroll-reveal className="mb-12 space-y-4 text-center">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground-muted transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Collections
            </Link>
            <p className="text-sm tracking-[0.2em] uppercase text-accent">
              {collection.name}
            </p>
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">
              {collection.tagline}
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-foreground-muted md:text-base">
              {intro}
            </p>
          </div>

          {buyingGuide && (
            <section
              data-scroll-reveal
              className="mx-auto mb-14 max-w-3xl rounded-2xl border border-border bg-surface px-6 py-6 text-left"
            >
              <h3 className="font-serif text-xl text-foreground">
                How to choose
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                {buyingGuide}
              </p>
            </section>
          )}

          {collectionProducts.length === 0 ? (
            <div data-scroll-reveal className="py-24 text-center">
              <p className="text-foreground-muted">
                No products in this collection yet.
              </p>
            </div>
          ) : (
            <div
              data-scroll-grid
              className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-3"
            >
              {collectionProducts.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={i < 3}
                  animateEntrance={false}
                />
              ))}
            </div>
          )}

          {faqs.length > 0 && (
            <section data-scroll-reveal className="mx-auto mt-20 max-w-3xl">
              <h3 className="mb-6 text-center font-serif text-2xl text-foreground">
                Collection FAQ
              </h3>
              <FaqAccordion items={faqs} />
            </section>
          )}

          {otherCollections.length > 0 && (
            <div
              data-scroll-reveal
              className="mt-20 border-t border-border/50 pt-16"
            >
              <div className="mb-8 text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
                  Continue Exploring
                </p>
                <h3 className="mt-2 font-serif text-2xl text-foreground">
                  Other Collections
                </h3>
              </div>
              <div
                data-scroll-grid
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {otherCollections.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/collections/${item.slug}`}
                    className="rounded-2xl border border-border/70 bg-surface p-6 transition-all hover:border-accent/50 hover:shadow-md hover:shadow-foreground/5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                      Collection
                    </p>
                    <p className="mt-2 font-serif text-xl text-foreground">
                      {item.name}
                    </p>
                    <p className="mt-1 text-sm text-foreground-muted">
                      {item.tagline}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
