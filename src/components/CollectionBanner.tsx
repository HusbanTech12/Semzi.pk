"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useAnimations } from "@/lib/animations";

interface CollectionBannerProps {
  name: string;
  tagline: string;
  imageUrl: string;
  href: string;
}

export default function CollectionBanner({
  name,
  tagline,
  imageUrl,
  href,
}: CollectionBannerProps) {
  const { fadeUp } = useAnimations();

  return (
    <section className="relative h-[50vh] min-h-100 overflow-hidden bg-foreground group">
      <motion.div
        className="absolute inset-0 bg-surface transition-transform duration-700 group-hover:scale-105 md:left-auto md:w-1/2"
        initial={false}
      >
        <Image
          src={imageUrl}
          alt={`${name} collection — Semzi handmade natural soap`}
          fill
          priority
          className="object-cover md:object-contain"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-r from-foreground/85 via-foreground/70 to-foreground/40 md:hidden" />
      <motion.div {...fadeUp} className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-lg space-y-4 md:max-w-[min(32rem,42vw)]">
            <p className="text-xs tracking-[0.2em] uppercase text-accent-subtle">
              Collection
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-background text-balance">
              {name}
            </h1>
            <p className="text-base sm:text-lg text-accent-subtle/80 font-serif italic text-pretty pr-4">
              {tagline}
            </p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                href={href}
                className="group/btn inline-block px-8 py-3 bg-accent text-background text-sm tracking-wider uppercase rounded-lg relative overflow-hidden"
              >
                <span className="relative z-10">Shop the Collection</span>
                <div className="absolute inset-0 bg-accent-strong opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 shadow-[0_0_40px_-4px_rgba(199,154,86,0.6)]" />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
