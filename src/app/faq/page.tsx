import Link from "next/link";
import SupportPageShell from "@/components/SupportPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { faqs } from "@/lib/faqs";
import { contactInfo, contactLinks } from "@/lib/contact";

type FaqPageProps = {
  searchParams?: Promise<{ topic?: string }>;
};

export default async function FaqPage({ searchParams }: FaqPageProps) {
  const params = searchParams ? await searchParams : undefined;
  const initialId = params?.topic ?? null;

  return (
    <SupportPageShell
      eyebrow="Support"
      title="Frequently asked questions"
      description="Shipping, COD, ingredients, and skin-care basics — straight answers from the Semzi studio."
    >
      <div data-scroll-reveal>
        <FaqAccordion items={faqs} initialId={initialId} />
      </div>

      <div data-scroll-grid className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border/70 bg-surface p-6 card-glow-brown">
          <h2 className="font-serif text-xl text-foreground">
            Which soap is right for me?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
            Match dry, oily, sensitive, or combination skin to a Semzi bar or hair
            ritual.
          </p>
          <Link
            href="/which-soap"
            className="mt-4 inline-flex text-sm font-medium text-accent-strong underline-offset-2 hover:underline"
          >
            Open the skin-type guide
          </Link>
        </div>
        <div className="rounded-2xl border border-border/70 bg-surface p-6 card-glow-brown">
          <h2 className="font-serif text-xl text-foreground">Still unsure?</h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
            Message us on WhatsApp — we help pick bars for gifts, sensitive skin,
            and scalp concerns every day.
          </p>
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex text-sm font-medium text-accent-strong underline-offset-2 hover:underline"
          >
            Chat on WhatsApp · {contactInfo.phoneDisplay}
          </a>
        </div>
      </div>
    </SupportPageShell>
  );
}
