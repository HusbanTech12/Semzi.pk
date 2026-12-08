"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useAnimations } from "@/lib/animations";
import type { FaqItem } from "@/lib/faqs";
import { cn } from "@/lib/utils";

type FaqAccordionProps = {
  items: FaqItem[];
  /** Open the item whose `id` matches (e.g. from URL hash). */
  initialId?: string | null;
};

export default function FaqAccordion({ items, initialId }: FaqAccordionProps) {
  const initialIndex = initialId
    ? items.findIndex((item) => item.id === initialId)
    : -1;
  const [openFaq, setOpenFaq] = useState<number | null>(
    initialIndex >= 0 ? initialIndex : null
  );
  const { cardHover } = useAnimations();

  return (
    <div className="space-y-3">
      {items.map((faq, i) => (
        <motion.div
          key={faq.id}
          id={faq.id}
          {...cardHover}
          className="scroll-mt-28 overflow-hidden rounded-xl border border-border bg-surface card-glow-brown"
        >
          <button
            type="button"
            onClick={() => setOpenFaq(openFaq === i ? null : i)}
            className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm text-foreground transition-colors hover:bg-surface-muted/50"
            aria-expanded={openFaq === i}
          >
            <span className="pr-4 font-medium">{faq.q}</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 text-foreground-muted transition-transform",
                openFaq === i && "rotate-180 text-accent"
              )}
            />
          </button>
          <AnimatePresence>
            {openFaq === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="px-4 pb-4 text-sm leading-relaxed text-foreground-muted">
                  {faq.a}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
