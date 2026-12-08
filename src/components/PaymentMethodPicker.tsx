"use client";

import { Banknote, Building2, Smartphone, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

export type PaymentMethodId =
  | "cod"
  | "jazzcash"
  | "easypaisa"
  | "bank_transfer"
  | "ubl_card";

export const PAYMENT_METHODS: {
  id: PaymentMethodId;
  label: string;
  description: string;
  icon: typeof Banknote;
  enabled: boolean;
}[] = [
  {
    id: "cod",
    label: "Cash on Delivery",
    description: "Pay when your order arrives",
    icon: Banknote,
    enabled: true,
  },
  {
    id: "jazzcash",
    label: "JazzCash",
    description: "We’ll share payment details on WhatsApp",
    icon: Smartphone,
    enabled: true,
  },
  {
    id: "easypaisa",
    label: "Easypaisa",
    description: "We’ll share payment details on WhatsApp",
    icon: Smartphone,
    enabled: true,
  },
  {
    id: "bank_transfer",
    label: "Bank transfer",
    description: "Account details sent after you place the order",
    icon: Building2,
    enabled: true,
  },
  {
    id: "ubl_card",
    label: "UBL Bank Card",
    description: "Pay with UBL debit/credit — secure UBL payment link on WhatsApp",
    icon: CreditCard,
    enabled: true,
  },
];

type PaymentMethodPickerProps = {
  value: PaymentMethodId;
  onChange: (method: PaymentMethodId) => void;
  className?: string;
};

export default function PaymentMethodPicker({
  value,
  onChange,
  className,
}: PaymentMethodPickerProps) {
  return (
    <fieldset className={cn("space-y-3", className)}>
      <legend className="sr-only">Payment method</legend>
      {PAYMENT_METHODS.map((method) => {
        const Icon = method.icon;
        const selected = value === method.id;
        const disabled = !method.enabled;

        return (
          <label
            key={method.id}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 transition-colors",
              disabled && "cursor-not-allowed opacity-55",
              selected && !disabled
                ? "border-accent bg-accent-subtle/40"
                : "border-border hover:border-accent/40",
              disabled && "hover:border-border"
            )}
          >
            <input
              type="radio"
              name="paymentMethod"
              value={method.id}
              checked={selected}
              disabled={disabled}
              onChange={() => {
                if (method.enabled) onChange(method.id);
              }}
              className="mt-1 h-4 w-4 accent-[var(--accent)]"
            />
            <Icon
              className={cn(
                "mt-0.5 h-4 w-4 shrink-0",
                selected && !disabled ? "text-accent-strong" : "text-foreground-muted"
              )}
              aria-hidden
            />
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-foreground">
                  {method.label}
                </span>
                {method.id === "cod" && (
                  <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-strong">
                    Recommended
                  </span>
                )}
                {disabled && (
                  <span className="rounded-full bg-surface-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-foreground-muted">
                    Soon
                  </span>
                )}
              </span>
              <span className="mt-0.5 block text-xs text-foreground-muted">
                {method.description}
              </span>
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
