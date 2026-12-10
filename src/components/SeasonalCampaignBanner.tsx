import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getActiveCampaign } from "@/lib/campaigns";

export default function SeasonalCampaignBanner() {
  const campaign = getActiveCampaign();
  if (!campaign) return null;

  return (
    <section
      aria-label={`${campaign.name} campaign`}
      className="bg-surface-muted py-10 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-foreground px-8 py-12 text-white lg:px-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(201,163,107,0.28),transparent_55%)]"
          />
          <div className="relative z-10 max-w-xl space-y-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-accent-subtle">
              {campaign.bannerEyebrow}
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight md:text-4xl">
              {campaign.bannerTitle}
            </h2>
            <p className="text-sm leading-relaxed text-white/85 md:text-base">
              {campaign.bannerBody}
            </p>
            <Link
              href={campaign.ctaHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-accent-strong hover:text-background"
            >
              {campaign.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
