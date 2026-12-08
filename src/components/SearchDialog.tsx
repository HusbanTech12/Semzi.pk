"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useProducts } from "@/lib/use-products";
import PriceDisplay from "@/components/PriceDisplay";
import { formatWeightGrams } from "@/lib/product-display";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
};

export default function SearchDialog({ open, onClose }: SearchDialogProps) {
  const { products, loading } = useProducts();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products
      .filter((p) => {
        const haystack = [
          p.name,
          p.tagline,
          p.category,
          p.collection,
          p.description,
          ...(p.skinConcern ?? []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 8);
  }, [products, query]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[85] bg-foreground/45 backdrop-blur-sm"
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 top-[max(1rem,env(safe-area-inset-top))] z-[95] mx-auto max-w-xl overflow-hidden rounded-2xl border border-border bg-background shadow-[0_24px_80px_-20px_rgba(28,22,18,0.45)] sm:inset-x-0 sm:top-24"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-foreground-muted" aria-hidden />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search soaps, hair rituals, sets…"
                className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-foreground-muted/60"
                aria-label="Search products"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-full p-2 text-foreground-muted transition-colors hover:bg-accent/10 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[min(70vh,28rem)] overflow-y-auto p-2">
              {loading ? (
                <p className="px-3 py-8 text-center text-sm text-foreground-muted">
                  Loading catalog…
                </p>
              ) : results.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-foreground-muted">
                  No products match “{query}”.
                </p>
              ) : (
                <ul className="space-y-1">
                  {results.map((product) => {
                    const weight = formatWeightGrams(product.weightGrams);
                    return (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-accent/8"
                        >
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-surface-muted">
                            {product.images[0] && (
                              <Image
                                src={product.images[0]}
                                alt=""
                                fill
                                className="object-cover"
                                sizes="48px"
                              />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-foreground">
                              {product.name}
                            </p>
                            <p className="truncate text-xs text-foreground-muted">
                              {product.collection}
                              {weight ? ` · ${weight}` : ""}
                            </p>
                          </div>
                          <PriceDisplay
                            priceCents={product.priceCents}
                            compareAtCents={product.compareAtPriceCents}
                            className="shrink-0 text-xs"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="border-t border-border px-4 py-3">
              <Link
                href="/shop"
                onClick={onClose}
                className="text-xs font-medium text-accent transition-colors hover:text-accent-strong"
              >
                Browse all products →
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
