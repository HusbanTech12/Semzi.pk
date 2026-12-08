"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export type SectionScrollIntensity = "subtle" | "normal" | "strong";

const INTENSITY_Y: Record<SectionScrollIntensity, number> = {
  subtle: 36,
  normal: 64,
  strong: 88,
};

type Props = {
  children: ReactNode;
  className?: string;
  intensity?: SectionScrollIntensity;
  disabled?: boolean;
};

/**
 * Section wrapper animated with GSAP ScrollTrigger (scrubbed enter → settle → soft drift).
 * Works with Lenis via SmoothScrollProvider’s ScrollTrigger.update bridge.
 */
export default function ScrollSection({
  children,
  className,
  intensity = "normal",
  disabled = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const rise = INTENSITY_Y[intensity];

  useGSAP(
    () => {
      if (disabled) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      registerGsap();
      const el = ref.current;
      if (!el) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        el,
        { opacity: 0, y: rise, scale: 0.965, transformOrigin: "center top" },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: "none",
          duration: 0.35,
        }
      ).to(el, {
        y: -rise * 0.22,
        scale: 0.992,
        ease: "none",
        duration: 0.35,
      });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { dependencies: [intensity, disabled, rise], revertOnUpdate: true }
  );

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
      data-scroll-section
      data-intensity={intensity}
    >
      {children}
    </div>
  );
}
