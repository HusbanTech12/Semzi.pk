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
        {/* Poster paints first; video fades in when ready */}
        <Image
          src="/videos/soap-preview.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className={`absolute inset-0 object-cover transition-opacity duration-700 ${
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
            preload="metadata"
            controls={false}
            disablePictureInPicture
            poster="/videos/soap-preview.jpg"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 [&::-webkit-media-controls]:hidden [&::-webkit-media-controls-start-playback-button]:hidden [&::-webkit-media-controls-enclosure]:hidden ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src="/videos/Soap1.mp4" type="video/mp4" />
          </video>
        )}

        {/* Stronger on mobile so white copy stays readable over the film */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-foreground/70 via-foreground/45 to-foreground/55 sm:bg-linear-to-r sm:from-foreground/75 sm:via-foreground/35 sm:to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-foreground/55 via-transparent to-transparent sm:hidden"
        />

        <div className="absolute inset-0 z-10 flex items-center overflow-hidden">
          <div className="w-full max-w-7xl pl-5 pr-6 pt-16 sm:pl-8 lg:pl-12 xl:pl-16">
            <div className="max-w-lg space-y-5 sm:space-y-6">
              <motion.p
                initial={fadeLeft.initial}
                animate={fadeLeft.animate}
                transition={{ ...(fadeLeft.transition ?? {}), delay: 0.08 }}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-accent"
              >
                Handmade · Honest
              </motion.p>

              <motion.h1
                initial={fadeLeft.initial}
                animate={fadeLeft.animate}
                transition={{
                  ...(fadeLeft.transition ?? {}),
                  duration: 0.85,
                  delay: 0.16,
                }}
                className="font-serif text-3xl font-bold leading-[1.2] sm:text-4xl lg:text-5xl"
              >
                <span className="bg-linear-to-r from-white via-accent-subtle to-accent bg-clip-text text-transparent drop-shadow-[0_2px_24px_rgba(201,163,107,0.45)]">
                  Natural Soap
                </span>
                <br />
                <span className="bg-linear-to-r from-white via-accent-subtle to-accent bg-clip-text text-transparent drop-shadow-[0_2px_24px_rgba(201,163,107,0.45)]">
                  Nothing Harsh
                </span>
              </motion.h1>

              <motion.p
                initial={fadeLeft.initial}
                animate={fadeLeft.animate}
                transition={{ ...(fadeLeft.transition ?? {}), delay: 0.28 }}
                className="max-w-sm text-sm font-medium leading-relaxed text-white/85 sm:text-base"
              >
                Small-batch bars for skin and hair — clean ingredients, no harsh
                extras.
              </motion.p>

              <motion.div
                initial={fadeLeft.initial}
                animate={fadeLeft.animate}
                transition={{ ...(fadeLeft.transition ?? {}), delay: 0.4 }}
                className="flex flex-wrap items-center gap-3 pt-2 sm:pt-3"
              >
                <Link
                  href="/#best-sellers"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-background transition-colors duration-300 hover:bg-accent-strong"
                >
                  Shop Best Sellers
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-white/20"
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
