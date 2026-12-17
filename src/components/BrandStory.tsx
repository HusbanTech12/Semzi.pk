"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

export default function BrandStory() {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mountVideo, setMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const start = () => setMountVideo(true);
    const win = window as Window & {
      requestIdleCallback?: (
        cb: IdleRequestCallback,
        opts?: IdleRequestOptions
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(start, { timeout: 1200 });
      return () => win.cancelIdleCallback?.(idleId);
    }
    const timeoutId = window.setTimeout(start, 200);
    return () => window.clearTimeout(timeoutId);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!mountVideo) return;
    const video = videoRef.current;
    if (!video) return;

    const markReady = () => setVideoReady(true);
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    const tryPlay = () => {
      void video.play().catch(() => undefined);
    };

    video.addEventListener("canplay", markReady);
    video.addEventListener("loadeddata", markReady);
    video.addEventListener("playing", markReady);
    tryPlay();
    video.addEventListener("canplay", tryPlay);

    return () => {
      video.removeEventListener("canplay", markReady);
      video.removeEventListener("loadeddata", markReady);
      video.removeEventListener("playing", markReady);
      video.removeEventListener("canplay", tryPlay);
    };
  }, [mountVideo]);

  return (
    <section className="border-t border-border/40 bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="left" scale>
            <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-border/60 bg-surface-muted shadow-xl shadow-foreground/5">
              <Image
                src="/images/Our-Story-img.jpeg"
                alt="Hand-pouring natural soap into small-batch molds"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover transition-opacity duration-700 ${
                  videoReady ? "opacity-0" : "opacity-100"
                }`}
              />

              {mountVideo && (
                <video
                  ref={videoRef}
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster="/images/Our-Story-img.jpeg"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    videoReady ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <source src="/videos/Soap1.mp4" type="video/mp4" />
                </video>
              )}

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/45 via-transparent to-transparent" />
              <div className="absolute left-4 top-4">
                <span className="inline-flex items-center rounded-full border border-white/25 bg-foreground/55 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  0:30 Making of Semzi
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-serif text-lg font-semibold italic text-white/95">
                  Hand-poured with patience, care, and human touch.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal direction="right" className="space-y-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
                Our Ethos
              </span>
              <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-heading-gradient md:text-4xl lg:text-5xl">
                Made slowly, by hand.
              </h2>
              <p className="max-w-md text-sm font-medium leading-relaxed text-foreground-muted md:text-base">
                Small batches, skin-kind ingredients, and nothing harsh —
                cured with care before they reach you. Semzi brings soul back
                to soap-making: glycerin and botanical bars for skin that
                deserves better.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <Link
                href="/about"
                className="group inline-flex min-h-11 items-center gap-3 rounded-xl bg-foreground px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-background shadow-md shadow-foreground/5 transition-all duration-300 hover:bg-accent hover:text-foreground"
              >
                <span>Read our story</span>
                <motion.svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.2 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </motion.svg>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
