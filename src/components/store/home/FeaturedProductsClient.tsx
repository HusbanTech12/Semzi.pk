"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import ScrollStagger from "@/components/ScrollStagger";
import type { Product } from "@/lib/products";

interface FeaturedProductsClientProps {
  featured: Product[];
  newArrivals?: Product[];
}

export default function FeaturedProductsClient({
  featured,
}: FeaturedProductsClientProps) {
  return (
    <section
      id="best-sellers"
      className="scroll-mt-28 bg-surface-muted/40 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-10">
        <ScrollStagger className="mb-14 space-y-3 text-center sm:mb-16" y={32}>
          <div className="space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
              Customer Favorites
            </span>
            <h2 className="font-serif text-3xl font-bold text-heading-gradient sm:text-4xl">
              Best Selling Products
            </h2>
            <p className="mx-auto max-w-xl text-sm font-medium leading-relaxed text-foreground-muted">
              The bars and rituals our community reaches for again and again.
            </p>
          </div>
        </ScrollStagger>

        <ScrollStagger
          className="mx-auto grid max-w-[84rem] grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4 lg:gap-8"
          stagger={0.12}
          y={48}
          start="top 85%"
        >
          {featured.map((product, i) => (
            <div key={product.id}>
              <ProductCard
                product={product}
                priority={i < 4}
                animateEntrance={false}
              />
            </div>
          ))}
        </ScrollStagger>

        <ScrollStagger className="mt-14 text-center" y={24} start="top 92%">
          <div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-10 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-background transition-colors duration-300 hover:bg-accent-strong"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollStagger>
      </div>
    </section>
  );
}
