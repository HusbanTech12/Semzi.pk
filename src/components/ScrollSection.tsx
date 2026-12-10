"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export type SectionScrollIntensity = "subtle" | "normal" | "strong";

const INTENSITY_Y: Record<SectionScrollIntensity, number> = {
  subtle: 24,
  normal: 36,
  strong: 48,
};

type Props = {
  children: ReactNode;
  className?: string;
  intensity?: SectionScrollIntensity;
  disabled?: boolean;
};

/**
 * Section enter animation — play once (no opacity scrub).
 * Scrubbed opacity was washing out content while scrolling up/down.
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

      const tween = gsap.fromTo(
        el,
        { opacity: 0, y: rise },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
            invalidateOnRefresh: true,
          },
        }
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(el, { clearProps: "opacity,transform" });
      };
    },
    { dependencies: [intensity, disabled, rise], revertOnUpdate: true }
  );

  return (
    <div
      ref={ref}
      className={cn(className)}
      data-scroll-section
      data-intensity={intensity}
    >
      {children}
    </div>
  );
}
