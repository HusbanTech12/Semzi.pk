"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Banknote,
  ChevronRight,
  CreditCard,
  Mail,
  Phone,
  Smartphone,
} from "lucide-react";
import { useAnimations } from "@/lib/animations";
import { contactInfo, contactLinks } from "@/lib/contact";
import { collections } from "@/lib/products";
import { socialPlatforms } from "@/lib/social";
import { toast } from "@/lib/toast";
import { subscribeNewsletterClient } from "@/lib/newsletter-client";
import SocialGlyph from "@/components/SocialGlyph";
import SemziLogo from "@/components/SemziLogo";

const footerLinks = {
  Shop: [
    { label: "All Products", href: "/shop" },
    { label: "Our Collections", href: "/collections" },
    ...collections.map((c) => ({
      label: c.name,
      href: `/collections/${c.slug}`,
    })),
    { label: "Gift Sets", href: "/shop?sets=1" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Journal", href: "/journal" },
    { label: "Social", href: "/social" },
    { label: "Contact", href: "/contact" },
  ],
  Support: [
    { label: "FAQ", href: "/faq" },
    { label: "Shipping & Returns", href: "/shipping" },
    { label: "Which soap is right for me?", href: "/which-soap" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const paymentMethods = [
  { label: "COD", icon: Banknote },
  { label: "JazzCash", icon: Smartphone },
  { label: "Easypaisa", icon: Smartphone },
  { label: "Card", icon: CreditCard },
] as const;

export default function Footer() {
  const { fadeUp } = useAnimations();
  const [submitting, setSubmitting] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-footer pt-16 text-white lg:pt-24">
      {/* Depth + lacquer shine on forest green */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#1a4634_0%,#143528_42%,#0e2a1f_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,rgba(201,163,107,0.32),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.14),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6"
        >
          <div className="space-y-6 lg:col-span-2">
            <Link href="/" className="group inline-block">
              <SemziLogo
                surface="onDark"
                className="h-9 opacity-100 transition-opacity duration-300 group-hover:opacity-85 sm:h-10"
              />
            </Link>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-white/90">
              Handmade natural soap, crafted with patience and care. Nothing harsh
              — just simple, skin-friendly ingredients you can trust.
            </p>

            <ul className="space-y-2.5 text-sm font-medium text-white/90">
              <li>
                <a
                  href={contactLinks.phone}
                  className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-accent"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
                  {contactInfo.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contactLinks.email}
                  className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
                  {contactInfo.email}
                </a>
              </li>
            </ul>

            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-white/75">
                Join the Journal
              </p>
              <form
                className="flex max-w-sm gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const email = new FormData(form).get("email");
                  if (typeof email !== "string" || !email.trim()) {
                    toast.error(
                      "Email required",
                      "Enter your email to join the journal."
                    );
                    return;
                  }
                  setSubmitting(true);
                  void subscribeNewsletterClient(email, "footer")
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
                          : "You're on the list",
                        result.message ||
                          "Welcome — check your inbox for code SEMZI10."
                      );
                    })
                    .finally(() => setSubmitting(false));
                }}
              >
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="Enter your email"
                  className="min-h-11 flex-1 rounded-sm border border-white/25 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 transition-all duration-300 focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:shadow-[0_0_20px_-4px_rgba(199,154,86,0.25)]"
                />
                <motion.button
                  type="submit"
                  disabled={submitting}
                  aria-label="Subscribe to the journal"
                  whileHover={submitting ? undefined : { scale: 1.05 }}
                  whileTap={submitting ? undefined : { scale: 0.95 }}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm bg-accent px-4 py-2.5 text-footer transition-colors hover:bg-accent-strong disabled:opacity-70"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </form>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialPlatforms.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-all duration-300 hover:border-accent/50 hover:bg-accent/15 hover:text-accent"
                >
                  <SocialGlyph name={social.name} className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/70">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group relative inline-block text-sm font-medium text-white transition-colors duration-300 hover:text-accent"
                    >
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.div
          {...fadeUp}
          className="mt-16 border-t border-white/20 pt-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <p className="mr-2 w-full text-center text-[10px] font-bold uppercase tracking-widest text-white/55 sm:mr-3 sm:w-auto sm:text-left">
              We accept
            </p>
            {paymentMethods.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white/90"
              >
                <Icon className="h-3.5 w-3.5 text-accent" aria-hidden />
                {label}
              </span>
            ))}
          </div>

          {/* Extra bottom padding clears fixed WhatsApp (left) + chat (right) FABs */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 pb-24 sm:flex-row sm:px-16 sm:pb-10">
            <p className="text-xs text-white/65">
              &copy; 2026 Semzi. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-white/65">
              <Link
                href="/privacy"
                className="group relative transition-colors duration-300 hover:text-accent"
              >
                Privacy Policy
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link
                href="/terms"
                className="group relative transition-colors duration-300 hover:text-accent"
              >
                Terms of Service
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
