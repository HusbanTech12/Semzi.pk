"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";

function shouldSkipRoute(pathname: string | null): boolean {
  if (!pathname) return true;
  return (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/sign-in") ||
    pathname.startsWith("/sign-up")
  );
}

function isManaged(el: Element): boolean {
  if (el.hasAttribute("data-scroll-skip")) return true;
  if (el.closest("[data-scroll-section]") || el.closest("[data-scroll-stagger]")) {
    return true;
  }
  // Inside a skip region: only animate explicit reveal/grid hooks
  if (el.closest("[data-scroll-skip]")) {
    return !(
      el.hasAttribute("data-scroll-reveal") || el.hasAttribute("data-scroll-grid")
    );
  }
  return false;
}

function bindReveals(scope: ParentNode): ScrollTrigger[] {
  const triggers: ScrollTrigger[] = [];

  const nodes = Array.from(
    scope.querySelectorAll<HTMLElement>("main > section, [data-scroll-reveal]")
  ).filter((el) => !isManaged(el) && el.dataset.scrollBound !== "1");

  nodes.forEach((el, index) => {
    el.dataset.scrollBound = "1";
    const rise = index === 0 ? 28 : 48;
    const tween = gsap.fromTo(
      el,
      {
        opacity: 0,
        y: rise,
        scale: 0.975,
        transformOrigin: "center top",
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          end: "top 58%",
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      }
    );
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
  });

  const grids = Array.from(
    scope.querySelectorAll<HTMLElement>("[data-scroll-grid]")
  ).filter((el) => !isManaged(el) && el.dataset.scrollBound !== "1");

  grids.forEach((grid) => {
    grid.dataset.scrollBound = "1";
    const items = gsap.utils.toArray<HTMLElement>(":scope > *", grid);
    if (!items.length) {
      delete grid.dataset.scrollBound;
      return;
    }
    gsap.set(items, { opacity: 0, y: 36 });
    const tween = gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: {
        trigger: grid,
        start: "top 85%",
        toggleActions: "play none none reverse",
        invalidateOnRefresh: true,
      },
    });
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
  });

  return triggers;
}

/**
 * Auto scroll-driven reveals for storefront pages:
 * - every `main section`
 * - `[data-scroll-reveal]` blocks
 * - `[data-scroll-grid]` children (stagger)
 *
 * Skips home ScrollSection/ScrollStagger trees and `data-scroll-skip` regions.
 * Re-binds when async content mounts (shop/PDP grids).
 */
export default function PageScrollReveal() {
  const pathname = usePathname();
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    if (shouldSkipRoute(pathname)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    registerGsap();

    const clear = () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
      document
        .querySelectorAll<HTMLElement>("[data-scroll-bound='1']")
        .forEach((el) => {
          delete el.dataset.scrollBound;
          gsap.set(el, { clearProps: "opacity,transform" });
        });
    };

    clear();
    triggersRef.current = bindReveals(document);
    ScrollTrigger.refresh();

    let debounce: number | undefined;
    const shell = document.querySelector(".page-shell") ?? document.body;
    const observer = new MutationObserver(() => {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(() => {
        const added = bindReveals(document);
        if (added.length) {
          triggersRef.current.push(...added);
          ScrollTrigger.refresh();
        }
      }, 120);
    });

    observer.observe(shell, { childList: true, subtree: true });

    const lateRefresh = window.setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      observer.disconnect();
      window.clearTimeout(debounce);
      window.clearTimeout(lateRefresh);
      clear();
    };
  }, [pathname]);

  return null;
}
