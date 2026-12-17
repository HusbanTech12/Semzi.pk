"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { toast } from "@/lib/toast";
import { subscribeNewsletterClient } from "@/lib/newsletter-client";
import Reveal from "./Reveal";

export default function CTA() {
  const [submitting, setSubmitting] = useState(false);

  return (
    <section id="join-journal" className="scroll-mt-28 bg-surface-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-foreground px-8 py-16 text-background lg:px-20 lg:py-20">
          <motion.div
            className="absolute top-0 right-0 h-80 w-80 -translate-y-1/2 translate-x-1/3 rounded-full bg-accent/10 blur-3xl"
            animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-0 left-0 h-64 w-64 translate-y-1/2 -translate-x-1/3 rounded-full bg-accent-subtle/5 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.1, 0.05] }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          />

          <div className="relative mx-auto max-w-2xl space-y-8 text-center">
            <Reveal className="space-y-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-accent">
                First-order offer
              </span>
              <h2 className="font-serif text-3xl leading-tight md:text-4xl">
                Get 10% off your first order
              </h2>
              <p className="mx-auto max-w-md leading-relaxed text-foreground-muted">
                Join the Semzi list for new drops, ingredient notes, and a welcome
                discount on your first order.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <form
                className="mx-auto flex w-full max-w-md flex-col gap-2 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const email = new FormData(form).get("email");
                  if (typeof email !== "string" || !email.trim()) {
                    toast.error(
                      "Email required",
                      "Enter your email to subscribe."
                    );
                    return;
                  }
                  setSubmitting(true);
                  void subscribeNewsletterClient(email, "homepage-cta")
                    .then((result) => {
                      if (!result.success) {
                        toast.error(
                          "Subscribe failed",
                          result.error || "Please try again."
                        );
                        return;
                      }
                      form.reset();
                      toast.success(
                        result.alreadySubscribed
                          ? "You're already on the list"
                          : "Welcome to Semzi",
                        result.message ||
                          `Use code ${result.couponCode} for 10% off your first order.`
                      );
                    })
                    .finally(() => setSubmitting(false));
                }}
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="Enter your email"
                  className="min-h-11 flex-1 rounded-lg border border-white/10 bg-white/5 px-5 py-3.5 text-sm text-background placeholder:text-foreground-muted/50 transition-all duration-300 focus:border-accent/50 focus:shadow-[0_0_20px_-4px_rgba(199,154,86,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                />
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={submitting ? undefined : { scale: 1.03 }}
                  whileTap={submitting ? undefined : { scale: 0.97 }}
                  className="group relative min-h-11 shrink-0 overflow-hidden rounded-lg bg-accent px-6 py-3.5 text-sm font-medium uppercase tracking-wider text-background disabled:opacity-70"
                >
                  <span className="relative z-10">
                    {submitting ? "Saving…" : "Subscribe"}
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-accent-strong to-accent-strong opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </motion.button>
              </form>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="text-[11px] leading-relaxed text-foreground-muted/80">
                We use your email for Semzi updates only. Unsubscribe anytime.{" "}
                <Link
                  href="/privacy"
                  className="underline decoration-accent/50 underline-offset-2 transition-colors hover:text-accent"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
