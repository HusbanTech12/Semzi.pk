import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import { getJournalPost, getJournalPosts } from "@/lib/journal";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getJournalPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return { title: "Journal" };
  return {
    title: post.title,
    description: post.excerpt.slice(0, 155),
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage, alt: post.coverAlt }],
    },
  };
}

export default async function JournalPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main className="bg-background pt-20">
        <article data-scroll-skip className="py-14 lg:py-20">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <Link
              href="/journal"
              className="text-sm font-medium text-accent-strong hover:underline"
            >
              ← All journal posts
            </Link>
            <header className="mt-6 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-strong">
                {post.publishedAt} · {post.readingMinutes} min read
              </p>
              <h1 className="font-serif text-3xl text-foreground md:text-4xl">
                {post.title}
              </h1>
              <p className="text-lg text-foreground-muted">{post.excerpt}</p>
            </header>

            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl bg-surface-muted">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>

            <div className="mt-10 space-y-5 text-base leading-relaxed text-foreground">
              {post.body.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            {post.collectionSlugs && post.collectionSlugs.length > 0 && (
              <div className="mt-12 rounded-2xl border border-border/70 bg-surface p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-strong">
                  Shop the story
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {post.collectionSlugs.map((collectionSlug) => (
                    <Link
                      key={collectionSlug}
                      href={`/collections/${collectionSlug}`}
                      className="inline-flex min-h-11 items-center rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-foreground transition-colors hover:bg-accent-strong hover:text-background"
                    >
                      View collection
                    </Link>
                  ))}
                  <Link
                    href="/shop"
                    className="inline-flex min-h-11 items-center rounded-xl border border-border px-5 py-2.5 text-sm font-bold text-foreground hover:border-accent"
                  >
                    Shop all
                  </Link>
                </div>
              </div>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
