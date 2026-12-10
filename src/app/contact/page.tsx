"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import GlowFrame from "@/components/GlowFrame";
import SocialGlyph from "@/components/SocialGlyph";
import { FormField, fieldClassName } from "@/components/FormField";
import { useAnimations } from "@/lib/animations";
import { contactInfo, contactLinks } from "@/lib/contact";
import { faqs } from "@/lib/faqs";
import type { SocialPlatformName } from "@/lib/social";
import {
  collectErrors,
  firstError,
  validateEmail,
  validateMessage,
  validateName,
  type FieldErrors,
} from "@/lib/form-validation";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

type ContactDetail = {
  title: string;
  body: string;
  href?: string;
  external?: boolean;
  lucideIcon?: typeof Phone;
  socialGlyph?: SocialPlatformName;
};

const contactDetails: ContactDetail[] = [
  {
    lucideIcon: Phone,
    title: "Phone / WhatsApp",
    body: contactInfo.phoneDisplay,
    href: contactLinks.whatsapp,
    external: true,
  },
  {
    lucideIcon: Mail,
    title: "Email",
    body: contactInfo.email,
    href: contactLinks.email,
  },
  {
    lucideIcon: MapPin,
    title: "Studio",
    body: contactInfo.studio,
  },
  {
    socialGlyph: "Instagram",
    title: "Instagram",
    body: "@semzi._",
    href: contactLinks.instagram,
    external: true,
  },
  {
    socialGlyph: "Facebook",
    title: "Facebook",
    body: "Semzi",
    href: contactLinks.facebook,
    external: true,
  },
];

type ContactForm = {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
};

const initialContactForm: ContactForm = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState<ContactForm>(initialContactForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const { cardHover } = useAnimations();

  function setField<K extends keyof ContactForm>(key: K, value: ContactForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handleContactSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = collectErrors([
      ["firstName", validateName(form.firstName, "First name")],
      ["lastName", validateName(form.lastName, "Last name")],
      ["email", validateEmail(form.email)],
      ["message", validateMessage(form.message)],
    ]);
    setErrors(nextErrors);
    const message = firstError(nextErrors);
    if (message) {
      toast.error("Check the form", message);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
      };
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send message");
      }
      setForm(initialContactForm);
      setErrors({});
      toast.success("Message sent", "We'll reply within 24 hours.");
    } catch (err) {
      toast.error(
        "Could not send",
        err instanceof Error ? err.message : "Please try again or WhatsApp us."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="bg-background pt-20">
        <section
          data-scroll-skip
          className="relative overflow-hidden py-20 lg:py-28"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_10%,rgba(201,163,107,0.14),transparent_55%)]" />
          <div className="ambient-glow pointer-events-none absolute right-[12%] top-10 h-56 w-56 rounded-full bg-accent/25 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
            <div data-scroll-reveal className="mb-14 space-y-4 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-accent">
                Get in Touch
              </p>
              <h1 className="font-serif text-4xl text-foreground md:text-5xl">
                We&apos;d Love to Hear from You
              </h1>
              <p className="mx-auto max-w-xl text-foreground-muted">
                Have a question about ingredients, shipping, or just want to say hello?
                Reach out — we reply within 24 hours.
              </p>
            </div>

            <div
              data-scroll-reveal
              className="mb-16 grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <Reveal direction="left" className="lg:col-span-5">
                <GlowFrame className="aspect-4/3 shadow-xl shadow-foreground/5">
                  <Image
                    src="/images/pages/contact-studio-still.png"
                    alt="Semzi studio still life with artisan soap packaging"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-foreground/40 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-subtle">
                      Studio Notes
                    </p>
                    <p className="mt-1 font-serif text-lg italic text-white/95">
                      Honest formulas. Patient craft. Real replies.
                    </p>
                  </div>
                </GlowFrame>
              </Reveal>

              <Reveal direction="right" className="lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {contactDetails.map((item) => {
                    const LucideIcon = item.lucideIcon;
                    const content = (
                      <>
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent-subtle text-accent-strong">
                          {LucideIcon ? (
                            <LucideIcon className="h-4 w-4" />
                          ) : (
                            <SocialGlyph
                              name={item.socialGlyph!}
                              className="h-4 w-4"
                            />
                          )}
                        </div>
                        <h3 className="text-sm font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-foreground-muted">
                          {item.body}
                        </p>
                      </>
                    );

                    return (
                      <motion.div
                        key={item.title}
                        {...cardHover}
                        className="rounded-2xl border border-border/70 bg-surface p-5 card-glow-brown"
                      >
                        {item.href ? (
                          <a
                            href={item.href}
                            {...(item.external
                              ? {
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                }
                              : {})}
                            className="block transition-colors hover:text-accent"
                          >
                            {content}
                          </a>
                        ) : (
                          content
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </Reveal>
            </div>

            <div
              data-scroll-reveal
              className="grid gap-12 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal direction="left">
                <motion.form
                  {...cardHover}
                  data-scroll-skip
                  noValidate
                  className="space-y-4 rounded-2xl border border-border/70 bg-surface p-6 card-glow-brown sm:p-8"
                  onSubmit={handleContactSubmit}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      id="contact-first-name"
                      label="First name"
                      error={errors.firstName}
                    >
                      <input
                        id="contact-first-name"
                        type="text"
                        name="firstName"
                        autoComplete="given-name"
                        value={form.firstName}
                        onChange={(e) => setField("firstName", e.target.value)}
                        aria-invalid={!!errors.firstName}
                        aria-describedby={
                          errors.firstName
                            ? "contact-first-name-error"
                            : undefined
                        }
                        placeholder="First name"
                        className={fieldClassName(
                          errors.firstName,
                          "bg-background"
                        )}
                      />
                    </FormField>
                    <FormField
                      id="contact-last-name"
                      label="Last name"
                      error={errors.lastName}
                    >
                      <input
                        id="contact-last-name"
                        type="text"
                        name="lastName"
                        autoComplete="family-name"
                        value={form.lastName}
                        onChange={(e) => setField("lastName", e.target.value)}
                        aria-invalid={!!errors.lastName}
                        aria-describedby={
                          errors.lastName
                            ? "contact-last-name-error"
                            : undefined
                        }
                        placeholder="Last name"
                        className={fieldClassName(
                          errors.lastName,
                          "bg-background"
                        )}
                      />
                    </FormField>
                  </div>
                  <FormField id="contact-email" label="Email" error={errors.email}>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setField("email", e.target.value)}
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      placeholder="your@email.com"
                      className={fieldClassName(errors.email, "bg-background")}
                    />
                  </FormField>
                  <FormField id="contact-subject" label="Subject">
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={(e) => setField("subject", e.target.value)}
                      placeholder="How can we help?"
                      className={fieldClassName(undefined, "bg-background")}
                    />
                  </FormField>
                  <FormField
                    id="contact-message"
                    label="Message"
                    error={errors.message}
                  >
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setField("message", e.target.value)}
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      placeholder="Write your message..."
                      className={fieldClassName(
                        errors.message,
                        "resize-none bg-background"
                      )}
                    />
                  </FormField>
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={submitting ? undefined : { scale: 1.01 }}
                    whileTap={submitting ? undefined : { scale: 0.98 }}
                    className="min-h-11 w-full rounded-lg bg-accent py-3 text-sm uppercase tracking-wider text-background shadow-[0_10px_30px_-12px_rgba(142,106,56,0.65)] transition-colors hover:bg-accent-strong disabled:opacity-70"
                  >
                    {submitting ? "Sending…" : "Send Message"}
                  </motion.button>
                </motion.form>
              </Reveal>

              <Reveal direction="right" className="space-y-6">
                <div className="flex items-end justify-between gap-4">
                  <h3 className="font-serif text-xl text-foreground">
                    Frequently Asked Questions
                  </h3>
                  <Link
                    href="/faq"
                    className="shrink-0 text-sm font-medium text-accent-strong underline-offset-2 hover:underline"
                  >
                    View all
                  </Link>
                </div>
                <div className="space-y-3">
                  {faqs.slice(0, 6).map((faq, i) => (
                    <motion.div
                      key={faq.id}
                      {...cardHover}
                      className="overflow-hidden rounded-xl border border-border bg-surface card-glow-brown"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm text-foreground transition-colors hover:bg-surface-muted/50"
                      >
                        <span className="pr-4 font-medium">{faq.q}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-foreground-muted transition-transform",
                            openFaq === i && "rotate-180 text-accent"
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {openFaq === i && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="px-4 pb-4 text-sm leading-relaxed text-foreground-muted">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
