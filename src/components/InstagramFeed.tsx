import Image from "next/image";
import Link from "next/link";
import { contactInfo, contactLinks } from "@/lib/contact";
import SocialGlyph from "@/components/SocialGlyph";

const FEED = [
  {
    src: "/images/products-img/coral-soap/01-packshot.webp",
    alt: "Semzi Coral glycerin bar still",
  },
  {
    src: "/images/products-img/cloud-soap/01-packshot.webp",
    alt: "Semzi Cloud glycerin bar still",
  },
  {
    src: "/images/products-img/beach-soap/01-packshot.webp",
    alt: "Semzi Beach soap still",
  },
  {
    src: "/images/products-img/sea-voyage-soap/01-packshot.webp",
    alt: "Semzi Sea Voyage soap still",
  },
  {
    src: "/images/products-img/nourish-goat-milk-aloe/01-packshot.webp",
    alt: "Semzi Goat Milk and Aloe bar",
  },
  {
    src: "/images/products-img/radiance/02-hand-size.webp",
    alt: "Semzi Radiance Cream Soap",
  },
] as const;

export default function InstagramFeed() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center sm:mb-12 sm:flex-row sm:text-left">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
              Instagram
            </span>
            <h2 className="font-serif text-3xl font-bold text-heading-gradient md:text-4xl">
              Follow the ritual
            </h2>
            <p className="max-w-md text-sm font-medium text-foreground-muted">
              Bars, batches, and coastal stills from{" "}
              <span className="text-foreground">@semzi._</span>
            </p>
          </div>
          <a
            href={contactLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em] text-foreground transition-colors hover:border-accent hover:text-accent-strong"
          >
            <SocialGlyph name="Instagram" className="h-4 w-4" />
            Follow {contactInfo.instagram.includes("semzi") ? "@semzi._" : "us"}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-5">
          {FEED.map((item) => (
            <a
              key={item.src}
              href={contactLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl border border-border/60 bg-surface-muted"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/15" />
            </a>
          ))}
        </div>

        <p className="mt-8 text-center text-[11px] text-foreground-muted">
          Tag @semzi._ for a chance to be featured.{" "}
          <Link
            href="/social"
            className="underline decoration-accent/40 underline-offset-2 hover:text-accent-strong"
          >
            All social links
          </Link>
        </p>
      </div>
    </section>
  );
}
