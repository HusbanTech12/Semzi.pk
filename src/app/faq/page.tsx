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

      <div data-scroll-reveal className="mt-12 rounded-2xl border border-border/70 bg-surface p-6 card-glow-brown">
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
    </SupportPageShell>
  );
}
