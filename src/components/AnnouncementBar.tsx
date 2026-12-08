"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { formatFreeShippingThreshold } from "@/lib/commerce";

const STORAGE_KEY = "semzi-announce-dismissed-v1";
const ROTATE_MS = 6500;

const MESSAGES = [
  {
    id: "delivery",
    href: "/shop",
    text: `Free delivery over ${formatFreeShippingThreshold()}`,
  },
  {
    id: "cod",
    href: "/shipping",
    text: "Cash on Delivery — pay when your order arrives",
  },
] as const;

export default function AnnouncementBar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const barRef = useRef<HTMLDivElement>(null);
  const [dismissed, setDismissed] = useState<boolean | null>(null);
  const [index, setIndex] = useState(0);

  const hidden =
    pathname?.startsWith("/admin") || pathname?.startsWith("/sign-");

  useEffect(() => {
    try {
      setDismissed(window.localStorage.getItem(STORAGE_KEY) === "1");
    } catch {
      setDismissed(false);
    }
  }, []);

  useEffect(() => {
    if (dismissed || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [dismissed, reduceMotion]);

  useEffect(() => {
    const root = document.documentElement;
    if (hidden || dismissed) {
      root.style.setProperty("--announcement-offset", "0px");
      return;
    }

    const sync = () => {
      const h = barRef.current?.offsetHeight ?? 0;
      root.style.setProperty("--announcement-offset", `${h}px`);
    };

    sync();
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("resize", sync);
      root.style.setProperty("--announcement-offset", "0px");
    };
  }, [dismissed, hidden, index]);

  if (hidden || dismissed === null || dismissed) return null;

  const message = MESSAGES[index] ?? MESSAGES[0];

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore quota / private mode
    }
    setDismissed(true);
  };

  return (
    <div
      ref={barRef}
      role="region"
      aria-label="Site announcements"
      className="fixed inset-x-0 top-0 z-60 border-b border-accent-strong/30 bg-foreground text-background"
    >
      <div className="relative mx-auto flex min-h-10 max-w-7xl items-center justify-center gap-3 px-10 py-2 sm:px-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={message.id}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <Link
              href={message.href}
              className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent-subtle transition-colors hover:text-accent sm:tracking-[0.18em]"
            >
              {message.text}
            </Link>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-background/70 transition-colors hover:bg-white/10 hover:text-background sm:right-4"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
