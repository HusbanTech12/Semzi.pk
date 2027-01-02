import Image from "next/image";
import Link from "next/link";
import { Star, Quote } from "lucide-react";
import { getPublishedReviews } from "@/lib/reviews";
import { contactInfo, contactLinks } from "@/lib/contact";
import SocialGlyph from "@/components/SocialGlyph";

const UGC_STILLS = [
  {
    src: "/images/products-img/beach-soap/01-packshot.webp",
    alt: "Beach Soap packshot",
  },
  {
    src: "/images/products-img/coral-soap/01-packshot.webp",
    alt: "Coral Soap packshot",
  },
  {
    src: "/images/products-img/cloud-soap/01-packshot.webp",
    alt: "Cloud Soap packshot",
  },
  {
    src: "/images/products-img/nourish-goat-milk-aloe/01-packshot.webp",
    alt: "Goat Milk soap packshot",
  },
  {
    src: "/images/products-img/collections/gift-sets.webp",
    alt: "Semzi packaging",
  },
  {
    src: "/images/Our-Story-img.jpeg",
    alt: "Handmade soap pouring",
  },
] as const;

export default async function Testimonials() {
  const reviews = await getPublishedReviews(6);

  return (
    <section className="relative overflow-hidden bg-accent-subtle py-24 lg:py-32">
      <div className="absolute inset-0 bg-linear-to-b from-accent/5 via-transparent to-accent/5" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 space-y-4 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-accent-strong">
            Social proof
          </span>
          <h2 className="font-serif text-3xl font-bold text-heading-gradient md:text-4xl">
            {reviews.length
              ? "Verified notes from customers"
              : "Loved by skin like yours"}
          </h2>
          <p className="mx-auto max-w-md text-sm font-medium leading-relaxed text-foreground-muted">
            {reviews.length
              ? "Only published, approved reviews appear here — we never invent ratings."
              : "We only show real, approved reviews. Until the first ones publish, tag us on Instagram with your bar or hair ritual."}
          </p>
        </div>

        {reviews.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="relative space-y-5 overflow-hidden rounded-2xl bg-surface p-8 shadow-lg shadow-foreground/5 lg:p-10"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-accent-strong via-accent to-accent-strong" />
                <Quote
                  className="h-8 w-8 text-accent-strong/60"
                  strokeWidth={1}
                  aria-hidden
                />
                <div
                  className="flex gap-0.5"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < review.rating
                          ? "fill-accent-strong text-accent-strong"
                          : "text-border"
                      }`}
                    />
                  ))}
                </div>
                {review.body && (
                  <p className="text-sm font-medium leading-relaxed text-foreground-muted">
                    &ldquo;{review.body}&rdquo;
                  </p>
                )}
                <div className="border-t border-accent-strong/20 pt-4">
                  <p className="text-sm font-bold text-foreground">
                    {review.displayName}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-foreground-muted">
                    {review.verifiedPurchase ? "Verified purchase" : "Customer"}
                    {review.productName ? ` · ${review.productName}` : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-lg rounded-2xl border border-border/70 bg-surface p-10 text-center">
            <SocialGlyph
              name="Instagram"
              className="mx-auto h-8 w-8 text-accent-strong"
            />
            <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
              Tag{" "}
              <a
                href={contactInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-strong underline-offset-2 hover:underline"
              >
                @semzi._
              </a>{" "}
              for a chance to be featured. Product reviews go live only after
              admin approval.
            </p>
            <Link
              href="/social"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:bg-accent-strong hover:text-background"
            >
              Visit Social
            </Link>
          </div>
        )}

        <div className="mt-14">
          <p className="mb-5 text-center font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent-strong">
            Customer photos &amp; studio stills
          </p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
            {UGC_STILLS.map((still) => (
              <a
                key={still.src}
                href={contactLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-lg border border-border/50 bg-surface"
              >
                <Image
                  src={still.src}
                  alt={still.alt}
                  fill
                  sizes="(max-width: 640px) 33vw, 16vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
