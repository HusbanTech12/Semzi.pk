"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Leaf, Package } from "lucide-react";
import { useAnimations } from "@/lib/animations";
import ScrollStagger from "@/components/ScrollStagger";

const features = [
  {
    icon: Sparkles,
    title: "Nature-First",
    description:
      "Built on naturally-derived, coconut-based ingredients — with only the few synthetic additives truly needed for safety and stability. No sulfates. No parabens. No fillers.",
  },
  {
    icon: Heart,
    title: "Handcrafted",
    description:
      "Made by hand, a few bars at a time. Every product gets the attention and care that mass production leaves behind.",
  },
  {
    icon: Leaf,
    title: "Cruelty-Free",
    description:
      "We never test on animals or our ingredients on them. Kind to your skin, and kind by principle.",
  },
  {
    icon: Package,
    title: "Eco-Conscious Packaging",
    description:
      "We choose packaging with care — recyclable materials, minimal waste, and nothing wrapped for the sake of appearance alone.",
  },
];

export default function Features() {
  const { cardHover } = useAnimations();

  return (
    <section className="bg-surface-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollStagger
          className="mx-auto mb-16 max-w-xl space-y-4 text-center"
          y={32}
        >
          <div className="space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
              Our Promise
            </span>
            <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-heading-gradient md:text-4xl">
              Crafted with Care,
              <br />
              Backed by Nature
            </h2>
          </div>
        </ScrollStagger>

        <ScrollStagger
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
          y={44}
          start="top 85%"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title}>
                <motion.div
                  {...cardHover}
                  className="group relative h-full cursor-default overflow-hidden rounded-2xl border border-border/50 bg-surface p-8 card-glow-brown hover:border-accent/50"
                >
                  <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-subtle transition-all duration-500 group-hover:bg-accent/15">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    >
                      <Icon
                        className="h-5 w-5 text-accent transition-colors duration-300 group-hover:text-accent-strong"
                        strokeWidth={1.5}
                      />
                    </motion.div>
                  </div>
                  <h3 className="relative mb-3 font-serif text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-accent-strong">
                    {feature.title}
                  </h3>
                  <p className="relative text-[13px] font-medium leading-relaxed text-foreground-muted/70">
                    {feature.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </ScrollStagger>
      </div>
    </section>
  );
}
