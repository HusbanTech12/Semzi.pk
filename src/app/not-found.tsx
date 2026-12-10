import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import NotFoundSearch from "@/components/NotFoundSearch";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] bg-background pt-20">
        <section
          data-scroll-skip
          className="relative overflow-hidden py-16 lg:py-24"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(201,163,107,0.16),transparent_55%)]" />
          <div className="relative z-10 mx-auto max-w-2xl px-6 text-center lg:px-8">
            <div className="relative mx-auto mb-8 h-40 w-40 overflow-hidden rounded-full border border-border/70 bg-surface-muted shadow-lg shadow-foreground/5 sm:h-48 sm:w-48">
              <Image
                src="/videos/soap-preview.jpg"
                alt="Semzi handmade soap"
                fill
                sizes="192px"
                className="object-cover object-center"
                priority
              />
            </div>

            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-accent-strong">
              404
            </p>
            <h1 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
              This page washed away
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-foreground-muted">
              We couldn&apos;t find that URL. Search the shop, or head back to a
              familiar shore.
            </p>

            <div className="mt-8">
              <NotFoundSearch />
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-8 py-3 text-sm uppercase tracking-wider text-background transition-colors hover:bg-accent-strong"
              >
                Go Home
              </Link>
              <Link
                href="/shop"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border px-8 py-3 text-sm uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent-strong"
              >
                Shop All
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-foreground-muted">
              <Link href="/collections" className="hover:text-accent-strong">
                Collections
              </Link>
              <Link href="/journal" className="hover:text-accent-strong">
                Journal
              </Link>
              <Link href="/faq" className="hover:text-accent-strong">
                FAQ
              </Link>
              <Link href="/contact" className="hover:text-accent-strong">
                Contact
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
