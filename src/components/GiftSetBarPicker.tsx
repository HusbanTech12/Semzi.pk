"use client";

import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import type { Product } from "@/lib/products";
import { selectedGiftSetCount } from "@/lib/products";
import { cn } from "@/lib/utils";

type GiftSetBarPickerProps = {
  bars: Product[];
  requiredCount: number;
  counts: Record<string, number>;
  onChange: (counts: Record<string, number>) => void;
};

export default function GiftSetBarPicker({
  bars,
  requiredCount,
  counts,
  onChange,
}: GiftSetBarPickerProps) {
  const selected = selectedGiftSetCount(counts);
  const remaining = requiredCount - selected;

  function setQty(slug: string, nextQty: number) {
    const current = counts[slug] ?? 0;
    const clamped = Math.max(0, nextQty);
    const delta = clamped - current;
    if (delta > 0 && selected + delta > requiredCount) return;
    onChange({ ...counts, [slug]: clamped });
  }

  return (
    <div className="space-y-3 rounded-xl border border-border bg-surface p-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Choose your bars
          </p>
          <p className="mt-1 text-xs leading-relaxed text-foreground-muted">
            Pick {requiredCount} glycerin bars. Mix scents or repeat a favourite.
          </p>
        </div>
        <p
          className={cn(
            "shrink-0 font-mono text-xs font-bold",
            remaining === 0 ? "text-success" : "text-accent-strong"
          )}
          aria-live="polite"
        >
          {selected} / {requiredCount}
        </p>
      </div>

      <ul className="space-y-2">
        {bars.map((bar) => {
          const qty = counts[bar.slug] ?? 0;
          const canIncrease = bar.inStock && remaining > 0;
          return (
            <li
              key={bar.slug}
              className="flex items-center gap-3 rounded-lg border border-border/70 bg-background px-2.5 py-2"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-surface-muted">
                <Image
                  src={bar.images[0] ?? "/images/products-img/collections/hydrating-glycerin-bars.webp"}
                  alt={bar.name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {bar.name}
                </p>
                <p className="truncate text-[11px] text-foreground-muted">
                  {bar.inStock ? bar.tagline ?? "Hydrating glycerin bar" : "Out of stock"}
                </p>
              </div>
              <div
                className="flex items-center rounded-lg border border-border"
                role="group"
                aria-label={`${bar.name} quantity`}
              >
                <button
                  type="button"
                  onClick={() => setQty(bar.slug, qty - 1)}
                  disabled={qty < 1}
                  aria-label={`Remove one ${bar.name}`}
                  className="flex h-11 w-11 items-center justify-center text-foreground-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-mono text-sm" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(bar.slug, qty + 1)}
                  disabled={!canIncrease}
                  aria-label={`Add one ${bar.name}`}
                  className="flex h-11 w-11 items-center justify-center text-foreground-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
