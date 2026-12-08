import Link from "next/link";
import SupportPageShell from "@/components/SupportPageShell";
import { contactInfo, contactLinks } from "@/lib/contact";

const guides = [
  {
    id: "dry",
    title: "Dry or tight skin",
    summary:
      "Look for glycerin-rich bars and cream soaps that cleanse without stripping. Keep bars on a dry dish so they last longer.",
    picks: [
      { name: "Beach Soap", href: "/product/beach-soap", note: "Creamy lather for dry, sensitive skin" },
      { name: "Coral Soap", href: "/product/coral-soap", note: "Gentle daily cleanse" },
      { name: "Goat Milk & Aloe", href: "/product/nourish-goat-milk-aloe", note: "Calming botanical edit" },
      { name: "Brightening Cream Soap", href: "/product/radiance", note: "Comfort + glow ritual" },
    ],
  },
  {
    id: "sensitive",
    title: "Sensitive or reactive skin",
    summary:
      "Choose simpler scent profiles, patch-test first, and avoid over-washing. Our formulas skip sulfates and parabens.",
    picks: [
      { name: "Goat Milk & Aloe", href: "/product/nourish-goat-milk-aloe", note: "Botanical calm" },
      { name: "Beach Soap", href: "/product/beach-soap", note: "Soft, spa-like lather" },
      { name: "Coral Soap", href: "/product/coral-soap", note: "Mild glycerin bar" },
    ],
  },
  {
    id: "oily",
    title: "Oily or congestion-prone",
    summary:
      "A thorough cleanse still should not leave skin squeaky. Pair a clarifying bar with a light leave-on routine you already trust.",
    picks: [
      { name: "Sea Voyage Soap", href: "/product/sea-voyage-soap", note: "Fresh cleanse for oily / acne-prone" },
      { name: "Cloud Soap", href: "/product/cloud-soap", note: "Everyday balance" },
      { name: "Clarity shampoo", href: "/product/clarity", note: "Scalp clarity, flake care" },
    ],
  },
  {
    id: "combination",
    title: "Normal or combination",
    summary:
      "Most Semzi glycerin bars work well here. Rotate by season — richer in winter, lighter in humid months.",
    picks: [
      { name: "Flora Soap", href: "/product/flora-soap", note: "Botanical everyday bar" },
      { name: "Cloud Soap", href: "/product/cloud-soap", note: "Soft, versatile cleanse" },
      { name: "Balance shampoo", href: "/product/balance", note: "Scalp equilibrium" },
    ],
  },
  {
    id: "hair",
    title: "Hair & scalp rituals",
    summary:
      "Hair Rituals are sulfate-free cleansers for scalp comfort — pick by concern, not by hype.",
    picks: [
      { name: "Clarity", href: "/product/clarity", note: "Dandruff-focused cleanse" },
      { name: "Balance", href: "/product/balance", note: "Oily / normal scalp" },
      { name: "Restore", href: "/product/restore", note: "Dry or damaged lengths" },
    ],
  },
];

export default function WhichSoapPage() {
  return (
    <SupportPageShell
      eyebrow="Guide"
      title="Which soap is right for me?"
      description="A simple skin-type map for Semzi bars and hair rituals — not a size chart. When in doubt, WhatsApp us a photo of your current routine."
    >
      <div data-scroll-grid className="space-y-8">
        {guides.map((guide) => (
          <article
            key={guide.id}
            id={guide.id}
            className="scroll-mt-28 rounded-2xl border border-border/70 bg-surface p-6 card-glow-brown sm:p-8"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
              Skin map
            </p>
            <h2 className="mt-2 font-serif text-2xl text-foreground">{guide.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground-muted sm:text-base">
              {guide.summary}
            </p>
            <ul className="mt-6 space-y-3">
              {guide.picks.map((pick) => (
                <li key={pick.href}>
                  <Link
                    href={pick.href}
                    className="group flex flex-col rounded-xl border border-border/60 bg-background/70 px-4 py-3 transition-colors hover:border-accent/50 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-medium text-foreground group-hover:text-accent-strong">
                      {pick.name}
                    </span>
                    <span className="mt-1 text-sm text-foreground-muted sm:mt-0">
                      {pick.note}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-accent/25 bg-accent-subtle/35 p-6">
        <h2 className="font-serif text-xl text-foreground">Prefer a human recommendation?</h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
          Tell us your skin type, climate, and whether the bar is for you or a gift. We reply on
          WhatsApp at{" "}
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent-strong underline-offset-2 hover:underline"
          >
            {contactInfo.phoneDisplay}
          </a>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="inline-flex rounded-lg bg-accent px-5 py-2.5 text-sm uppercase tracking-wider text-background transition-colors hover:bg-accent-strong"
          >
            Shop all
          </Link>
          <Link
            href="/faq"
            className="inline-flex rounded-lg border border-border px-5 py-2.5 text-sm uppercase tracking-wider text-foreground-muted transition-colors hover:border-accent/40 hover:text-foreground"
          >
            Read FAQ
          </Link>
        </div>
      </div>
    </SupportPageShell>
  );
}
