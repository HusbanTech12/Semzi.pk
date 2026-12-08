"use client";

import { motion } from "framer-motion";
import { HandHeart, Leaf, Rabbit, Banknote } from "lucide-react";
import ScrollStagger from "@/components/ScrollStagger";

const items = [
  { icon: HandHeart, label: "Handmade in Small Batches" },
  { icon: Leaf, label: "Sulfate & Paraben Free" },
  { icon: Rabbit, label: "Cruelty-Free" },
  { icon: Banknote, label: "Cash on Delivery" },
];

export default function TrustBar() {
  return (
    <section className="border-b border-border/50 bg-surface/60 py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollStagger
          className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border/50"
          stagger={0.08}
          y={28}
          start="top 88%"
        >
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="group flex items-center justify-center gap-3 lg:px-8"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-accent transition-colors duration-300 group-hover:text-accent-strong"
                    strokeWidth={1.5}
                  />
                </motion.div>
                <span className="text-[11px] uppercase tracking-[0.15em] text-foreground-muted transition-colors duration-300 group-hover:text-foreground">
                  {item.label}
                </span>
              </div>
            );
          })}
        </ScrollStagger>
      </div>
    </section>
  );
}
