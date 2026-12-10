"use client";

import {
  SUBSCRIBE_SAVE_INTERVALS,
  type SubscribeIntervalId,
} from "@/lib/subscribe-save";

type SubscribeSaveOptionProps = {
  enabled: boolean;
  intervalId: SubscribeIntervalId | null;
  onChange: (intervalId: SubscribeIntervalId | null) => void;
};

export default function SubscribeSaveOption({
  enabled,
  intervalId,
  onChange,
}: SubscribeSaveOptionProps) {
  if (!enabled) return null;

  return (
    <fieldset className="space-y-3 rounded-xl border border-border/70 bg-surface-muted/40 p-4">
      <legend className="px-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent-strong">
        Subscribe &amp; save
      </legend>
      <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-foreground">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 accent-[var(--color-accent-strong)]"
          checked={intervalId !== null}
          onChange={(e) =>
            onChange(e.target.checked ? SUBSCRIBE_SAVE_INTERVALS[0].id : null)
          }
        />
        <span>
          Reorder on a schedule — we confirm each dispatch on WhatsApp before
          shipping. Cancel anytime.
        </span>
      </label>
      {intervalId && (
        <div className="flex flex-wrap gap-2 pl-7">
          {SUBSCRIBE_SAVE_INTERVALS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              className={`min-h-11 rounded-lg border px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                intervalId === option.id
                  ? "border-accent-strong bg-accent/30 text-foreground"
                  : "border-border text-foreground-muted hover:border-accent"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </fieldset>
  );
}
