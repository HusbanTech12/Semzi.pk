"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useProducts } from "@/lib/use-products";
import PriceDisplay from "@/components/PriceDisplay";
import { formatProductSize } from "@/lib/product-display";
import type { ProductResult } from "@/lib/db-queries";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
};

const QUERY_ALIASES: Record<string, string[]> = {
  shampoo: ["shampoo", "shampoos", "hair", "scalp", "hair ritual", "hair rituals"],
  shampoos: ["shampoo", "shampoos", "hair", "scalp", "hair ritual", "hair rituals"],
  soap: ["soap", "soaps", "bar", "bars"],
  soaps: ["soap", "soaps", "bar", "bars"],
  cream: ["cream", "radiance", "brightening"],
  gift: ["gift", "gifts", "set", "sets", "bundle"],
  gifts: ["gift", "gifts", "set", "sets", "bundle"],
  set: ["gift", "set", "sets", "bundle"],
  sets: ["gift", "set", "sets", "bundle"],
};

function productKeywords(product: ProductResult): string[] {
  const category = (product.category ?? "").toLowerCase();
  const collection = (product.collection ?? "").toLowerCase();
  const extras: string[] = [];

  if (
    category.includes("hair") ||
    category.includes("shampoo") ||
    collection.includes("hair")
  ) {
    extras.push("shampoo", "shampoos", "hair", "scalp");
  }
  if (category.includes("soap") || category.includes("glycerin")) {
    extras.push("soap", "soaps", "bar");
  }
  if (category.includes("cream") || collection.includes("radiance")) {
    extras.push("cream", "radiance", "face wash");
  }
  if (category.includes("gift") || collection.includes("gift")) {
    extras.push("gift", "set", "bundle");
  }

  return extras;
}

function productHaystack(product: ProductResult): string {
  return [
    product.name,
    product.slug.replace(/-/g, " "),
    product.tagline,
    product.category,
    product.collection,
    product.description,
    ...(product.skinConcern ?? []),
    ...productKeywords(product),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function matchesQuery(haystack: string, query: string): boolean {
  const tokens = query.split(/\s+/).filter(Boolean);
  return tokens.every((token) => {
    if (haystack.includes(token)) return true;
    return (QUERY_ALIASES[token] ?? []).some((alias) => haystack.includes(alias));
  });
}

function uniqueBySlug(products: ProductResult[]): ProductResult[] {
  const seen = new Set<string>();
  return products.filter((product) => {
    if (seen.has(product.slug)) return false;
    seen.add(product.slug);
    return true;
  });
}

export default function SearchDialog({ open, onClose }: SearchDialogProps) {
  const { products, loading } = useProducts();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const catalog = useMemo(() => uniqueBySlug(products), [products]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.slice(0, 6);
    return catalog
      .filter((product) => matchesQuery(productHaystack(product), q))
      .slice(0, 8);
  }, [catalog, query]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>(
      `[data-suggestion-index="${activeIndex}"]`
    );
    active?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, results.length]);

  const openSuggestion = (slug: string) => {
    onClose();
    router.push(`/product/${slug}`);
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const selected = results[activeIndex] ?? results[0];
      if (selected) openSuggestion(selected.slug);
    }
  };

  const showingSuggestions = query.trim().length > 0;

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
                type="text"
                enterKeyHint="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Search soaps, shampoos, sets…"
                className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-foreground-muted/60 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden [&::-ms-clear]:hidden"
                aria-label="Search products"
                aria-autocomplete="list"
                aria-controls="search-suggestions"
                aria-expanded={results.length > 0}
                aria-activedescendant={
                  results[activeIndex]
                    ? `search-suggestion-${results[activeIndex].slug}`
                    : undefined
                }
                role="combobox"
                autoComplete="off"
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
                <>
                  <p className="px-3 pb-1 pt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground-muted">
                    {showingSuggestions ? "Suggestions" : "Popular products"}
                  </p>
                  <ul
                    ref={listRef}
                    id="search-suggestions"
                    role="listbox"
                    aria-label="Search suggestions"
                    className="space-y-1"
                  >
                    {results.map((product, index) => {
                      const size = formatProductSize(product);
                      const meta = product.volumeMl
                        ? product.tagline?.trim() || product.collection
                        : product.collection;
                      const active = index === activeIndex;
                      return (
                        <li
                          key={product.slug}
                          id={`search-suggestion-${product.slug}`}
                          role="option"
                          aria-selected={active}
                          data-suggestion-index={index}
                        >
                          <Link
                            href={`/product/${product.slug}`}
                            onClick={onClose}
                            onMouseEnter={() => setActiveIndex(index)}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                              active ? "bg-accent/12" : "hover:bg-accent/8"
                            }`}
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
                              <p className="flex min-w-0 items-baseline gap-1 text-xs text-foreground-muted">
                                <span className="truncate">{meta}</span>
                                {size ? (
                                  <span className="shrink-0">· {size}</span>
                                ) : null}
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
                </>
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
