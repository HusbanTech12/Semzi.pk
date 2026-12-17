"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useAnimations } from "@/lib/animations";
import ScrollStagger from "@/components/ScrollStagger";

const TIERS = [
  {
    name: "Duo",
    price: "PKR 1,299",
    compareAt: "PKR 1,398",
    note: "Any 2 bars",
    href: "/product/glycerin-duo",
  },
  {
    name: "Trio",
    price: "PKR 1,899",
    compareAt: "PKR 2,097",
    note: "Any 3 bars",
    href: "/product/glycerin-trio",
    featured: true,
  },
  {
    name: "Discovery",
    price: "PKR 2,999",
    compareAt: "PKR 3,495",
    note: "5 bars in gift box",
    href: "/product/discovery-set",
  },
] as const;

export default function BundleOfferBanner() {
  const { cardHover } = useAnimations();

  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-accent/25 bg-linear-to-br from-accent-subtle via-surface-muted to-accent/20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-48 rounded-full bg-accent-strong/15 blur-3xl"
          />

          <div className="relative grid gap-10 px-8 py-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14 lg:px-14 lg:py-16">
            <ScrollStagger
              className="space-y-6 text-center lg:text-left"
              y={36}
            >
              <div className="space-y-6">
                <div className="space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-accent-strong">
                    Limited offer
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-heading-gradient md:text-4xl">
                    Build your set. Save up to 14%.
                  </h2>
                  <p className="mx-auto max-w-md text-sm font-medium leading-relaxed text-foreground-muted lg:mx-0">
                    Any 3 bars for{" "}
                    <span className="font-mono font-bold text-foreground">
                      PKR 1,899
                    </span>{" "}
                    <span className="font-mono text-foreground-muted line-through">
                      PKR 2,097
                    </span>
                    . Mix glycerin bars for bath, body, and gifting.
                  </p>
                </div>

                <div className="flex justify-center lg:justify-start">
                  <Link
                    href="/shop?sets=1"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-background transition-colors hover:bg-accent-strong"
                  >
                    Shop Bundles
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollStagger>

            <div>
              <ScrollStagger
                className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3"
                stagger={0.1}
                y={32}
                start="top 88%"
              >
                {TIERS.map((tier) => (
                  <motion.div key={tier.name} {...cardHover}>
                    <Link
                      href={tier.href}
                      className={`block rounded-xl border px-4 py-4 text-center backdrop-blur-sm transition-colors ${
                        "featured" in tier && tier.featured
                          ? "border-accent/50 bg-surface shadow-sm shadow-accent/10"
                          : "border-border/60 bg-surface/80 hover:border-accent/40"
                      }`}
                    >
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                        {tier.name}
                      </p>
                      <p className="mt-2 font-mono text-lg font-bold text-accent-strong">
                        {tier.price}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-foreground-muted line-through">
                        {tier.compareAt}
                      </p>
                      <p className="mt-1 text-xs font-medium text-foreground-muted">
                        {tier.note}
                      </p>
                    </Link>
                  </motion.div>
                ))}
              </ScrollStagger>
              <p className="mt-4 text-center text-[11px] leading-relaxed text-foreground-muted lg:text-left">
                Honest set pricing on glycerin bars. Free delivery from PKR
                2,500.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
