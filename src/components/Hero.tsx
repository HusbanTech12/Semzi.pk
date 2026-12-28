"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useAnimations } from "@/lib/animations";

function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const sync = () => {
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const noHover = window.matchMedia("(hover: none)").matches;
      const touchPoints = navigator.maxTouchPoints > 0;
      setIsTouch(coarse || noHover || touchPoints);
    };

    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  return isTouch;
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const useAutoplay = prefersReducedMotion || isTouch;
  const { fadeLeft } = useAnimations();

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const durationRef = useRef(0);
  const targetProgressRef = useRef(0);

  const [mountVideo, setMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progressWidth = useTransform(scrollYProgress, [0, 0.92], ["0%", "100%"]);

  // Defer video until after first paint so the poster + copy are LCP-friendly.
  useEffect(() => {
    const start = () => setMountVideo(true);
    const win = window as Window & {
      requestIdleCallback?: (
        cb: IdleRequestCallback,
        opts?: IdleRequestOptions
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(start, { timeout: 900 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timeoutId = window.setTimeout(start, 120);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!mountVideo) return;
    const video = videoRef.current;
    if (!video) return;

    const markReady = () => setVideoReady(true);
    const onMeta = () => {
      durationRef.current = video.duration || 0;
    };

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.disablePictureInPicture = true;
    video.controls = false;

    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("canplay", markReady);
    video.addEventListener("loadeddata", markReady);
    video.addEventListener("playing", markReady);

    if (useAutoplay) {
      video.loop = true;
      const tryPlay = () => {
        video.muted = true;
        void video.play().catch(() => undefined);
      };

      tryPlay();
      video.addEventListener("canplay", tryPlay);
      const retry = window.setTimeout(tryPlay, 250);

      return () => {
        window.clearTimeout(retry);
        video.removeEventListener("canplay", tryPlay);
        video.removeEventListener("loadedmetadata", onMeta);
        video.removeEventListener("canplay", markReady);
        video.removeEventListener("loadeddata", markReady);
        video.removeEventListener("playing", markReady);
      };
    }

    video.pause();
    video.load();
    if (video.readyState >= 1) onMeta();
    if (video.readyState >= 2) markReady();

    return () => {
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("canplay", markReady);
      video.removeEventListener("loadeddata", markReady);
      video.removeEventListener("playing", markReady);
    };
  }, [mountVideo, useAutoplay]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (useAutoplay) return;
    targetProgressRef.current = Math.min(progress / 0.92, 1);
  });

  useEffect(() => {
    if (!mountVideo || useAutoplay) return;
    const video = videoRef.current;
    if (!video) return;

    let frame = 0;
    const tick = () => {
      const duration = durationRef.current;
      if (duration && video.readyState >= 2) {
        const target = targetProgressRef.current * Math.max(duration - 0.05, 0);
        const current = video.currentTime;
        const delta = target - current;
        if (Math.abs(delta) > 0.012) {
          try {
            video.currentTime = Math.abs(delta) > 0.4 ? target : current + delta * 0.3;
          } catch {
            // Some browsers reject seeks while not fully ready
          }
        }
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [mountVideo, useAutoplay]);

  return (
    <section
      ref={sectionRef}
      id="scroll-hero"
      aria-label="Semzi Beach Collection film"
      className={useAutoplay ? "relative h-screen" : "relative h-[200vh]"}
    >
      <div className="relative sticky top-0 h-screen overflow-hidden bg-foreground">
        {/* Poster paints first (LCP); video mounts after idle */}
        <Image
          src="/videos/soap-preview.jpg"
          alt="Semzi handmade natural soap bars"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className={`absolute inset-0 object-cover object-[62%_center] sm:object-center transition-opacity duration-700 ${
            videoReady ? "opacity-0" : "opacity-100"
          }`}
        />

        {mountVideo && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop={useAutoplay}
            playsInline
            preload="none"
            controls={false}
            disablePictureInPicture
            poster="/videos/soap-preview.jpg"
            className={`absolute inset-0 h-full w-full object-cover object-[62%_center] sm:object-center transition-opacity duration-700 [&::-webkit-media-controls]:hidden [&::-webkit-media-controls-start-playback-button]:hidden [&::-webkit-media-controls-enclosure]:hidden ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src="/videos/Soap1.mp4" type="video/mp4" />
          </video>
        )}

        {/* Dark scrim — mobile-first so cream/gold copy stays WCAG-readable */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-foreground/80 via-foreground/55 to-foreground/70 sm:bg-linear-to-r sm:from-foreground/80 sm:via-foreground/40 sm:to-foreground/15"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/50 via-transparent to-transparent sm:hidden"
        />

        <div className="absolute inset-0 z-10 flex items-center overflow-hidden">
          <div className="w-full max-w-7xl pl-5 pr-6 pt-16 sm:pl-8 lg:pl-12 xl:pl-16">
            <div className="max-w-lg space-y-5 sm:space-y-6">
              <motion.p
                initial={fadeLeft.initial}
                animate={fadeLeft.animate}
                transition={{ ...(fadeLeft.transition ?? {}), delay: 0.08 }}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-accent-subtle"
              >
                Made in Pakistan
              </motion.p>

              <motion.h1
                initial={fadeLeft.initial}
                animate={fadeLeft.animate}
                transition={{
                  ...(fadeLeft.transition ?? {}),
                  duration: 0.85,
                  delay: 0.16,
                }}
                className="font-serif text-3xl font-bold leading-[1.2] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] sm:text-4xl lg:text-5xl"
              >
                Gentle soaps.
                <br />
                <span className="text-accent-subtle">Nothing harsh.</span>
              </motion.h1>

              <motion.p
                initial={fadeLeft.initial}
                animate={fadeLeft.animate}
                transition={{ ...(fadeLeft.transition ?? {}), delay: 0.28 }}
                className="max-w-sm text-sm font-medium leading-relaxed text-white/90 sm:text-base"
              >
                Glycerin soaps, a creamy face cleanser and sulfate-free hair
                care. Rituals for everyday use.
              </motion.p>

              <motion.div
                initial={fadeLeft.initial}
                animate={fadeLeft.animate}
                transition={{ ...(fadeLeft.transition ?? {}), delay: 0.4 }}
                className="flex flex-wrap items-center gap-3 pt-2 sm:pt-3"
              >
                <Link
                  href="/collections"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-foreground transition-colors duration-300 hover:bg-accent-strong hover:text-background"
                >
                  Explore the Collection
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/45 bg-white/15 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white/70 hover:bg-white/25"
                >
                  Our Ethos
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        {!useAutoplay && (
          <div className="absolute bottom-0 left-0 right-0 z-10 h-0.5 bg-white/10">
            <motion.div className="h-full bg-accent" style={{ width: progressWidth }} />
          </div>
        )}
      </div>
    </section>
  );
}
