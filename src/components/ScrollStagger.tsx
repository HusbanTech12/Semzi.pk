"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  /** Child selector that should stagger (default: direct children). */
  itemSelector?: string;
  y?: number;
  stagger?: number;
  start?: string;
};

/**
 * Staggers children into view once with GSAP ScrollTrigger (play / reverse).
 */
export default function ScrollStagger({
  children,
  className,
  itemSelector = ":scope > *",
  y = 40,
  stagger = 0.1,
  start = "top 82%",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      registerGsap();
      const root = ref.current;
      if (!root) return;

      const items = gsap.utils.toArray<HTMLElement>(itemSelector, root);
      if (!items.length) return;

      gsap.set(items, { opacity: 0, y });

      const tween = gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: "power2.out",
        stagger,
        scrollTrigger: {
          trigger: root,
          start,
          // Play once — reverse was fading content back out on scroll-up.
          toggleActions: "play none none none",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { dependencies: [itemSelector, y, stagger, start], revertOnUpdate: true }
  );

  return (
    <div ref={ref} className={cn(className)} data-scroll-stagger>
      {children}
    </div>
  );
}
