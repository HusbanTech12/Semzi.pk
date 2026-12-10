import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import { getJournalPosts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Semzi journal — ingredient notes, COD tips, and hair & skin rituals from our Pakistan studio.",
  alternates: { canonical: "/journal" },
};

export default function JournalIndexPage() {
  const posts = getJournalPosts();

  return (
    <>
      <Navbar />
      <main className="bg-background pt-20">
        <section data-scroll-skip className="relative overflow-hidden py-16 lg:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(201,163,107,0.14),transparent_50%)]" />
          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl space-y-4 text-center">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-accent-strong">
                Journal
              </p>
              <h1 className="font-serif text-4xl text-foreground md:text-5xl">
                Notes from the studio
              </h1>
              <p className="text-foreground-muted">
                Biweekly stories on ingredients, routines, and how Semzi ships
                across Pakistan — COD first.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="group overflow-hidden rounded-2xl border border-border/70 bg-surface"
                >
                  <Link href={`/journal/${post.slug}`} className="block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                      <Image
                        src={post.coverImage}
                        alt={post.coverAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="space-y-3 p-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-strong">
                        {post.publishedAt} · {post.readingMinutes} min
                      </p>
                      <h2 className="font-serif text-xl text-foreground transition-colors group-hover:text-accent-strong">
                        {post.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-foreground-muted">
                        {post.excerpt}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
