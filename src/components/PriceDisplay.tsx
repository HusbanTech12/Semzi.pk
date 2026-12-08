import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  priceCents: number;
  compareAtCents?: number;
  className?: string;
  /** Show “Save PKR X” when compare-at is honestly higher. */
  showSavings?: boolean;
}

const formatPrice = (cents: number) =>
  `PKR ${(cents / 100).toLocaleString("en-PK")}`;

export default function PriceDisplay({
  priceCents,
  compareAtCents,
  className,
  showSavings = false,
}: PriceDisplayProps) {
  const hasCompare =
    typeof compareAtCents === "number" &&
    compareAtCents > priceCents &&
    compareAtCents > 0;
  const price = formatPrice(priceCents);
  const comparePrice = hasCompare ? formatPrice(compareAtCents) : undefined;
  const savingsCents = hasCompare ? compareAtCents - priceCents : 0;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono", className)}>
      <span
        className={cn(
          "text-sm font-medium",
          hasCompare && "text-destructive"
        )}
      >
        {price}
      </span>
      {comparePrice && (
        <span className="text-xs text-foreground-muted/50 line-through">
          {comparePrice}
        </span>
      )}
      {showSavings && savingsCents > 0 && (
        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-success">
          Save {formatPrice(savingsCents)}
        </span>
      )}
    </div>
  );
}
