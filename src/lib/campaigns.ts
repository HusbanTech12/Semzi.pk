/**
 * Seasonal / calendar campaigns for announcement bar + homepage banner.
 * Edit windows as Semzi confirms creative and offers.
 */

export type Campaign = {
  id: string;
  name: string;
  /** Inclusive ISO date (YYYY-MM-DD), local calendar intent */
  startsOn: string;
  endsOn: string;
  announcement: string;
  announcementHref: string;
  bannerEyebrow: string;
  bannerTitle: string;
  bannerBody: string;
  ctaLabel: string;
  ctaHref: string;
};

export const campaigns: Campaign[] = [
  {
    id: "winter-soft",
    name: "Winter soft skin",
    startsOn: "2025-11-15",
    endsOn: "2026-02-28",
    announcement: "Winter soft skin — glycerin bars for dry-season comfort",
    announcementHref: "/collections/hydrating-glycerin-bars",
    bannerEyebrow: "Winter ritual",
    bannerTitle: "Softer cleanses for dry-season skin",
    bannerBody:
      "Humectant glycerin bars and cream soaps for tight, weather-worn skin. COD across Pakistan.",
    ctaLabel: "Shop glycerin bars",
    ctaHref: "/collections/hydrating-glycerin-bars",
  },
  {
    id: "ramadan-eid",
    name: "Ramadan & Eid gifting",
    startsOn: "2026-02-17",
    endsOn: "2026-03-22",
    announcement: "Ramadan & Eid — gift sets ready for COD delivery",
    announcementHref: "/shop?sets=1",
    bannerEyebrow: "Gifting season",
    bannerTitle: "Thoughtful sets for Ramadan & Eid",
    bannerBody:
      "Curated Semzi gift sets with simple, skin-friendly ingredients — wrap-ready and COD-friendly.",
    ctaLabel: "Shop gift sets",
    ctaHref: "/shop?sets=1",
  },
  {
    id: "wedding-season",
    name: "Wedding season",
    startsOn: "2026-04-01",
    endsOn: "2026-06-30",
    announcement: "Wedding season — radiance cream soap & discovery sets",
    announcementHref: "/collections/radiance-cream-soap",
    bannerEyebrow: "Wedding season",
    bannerTitle: "Glow-ready rituals for the season",
    bannerBody:
      "Radiance cream soap and discovery sets for guest gifts and pre-event routines.",
    ctaLabel: "Shop radiance",
    ctaHref: "/collections/radiance-cream-soap",
  },
  {
    id: "11-11",
    name: "11.11",
    startsOn: "2026-11-08",
    endsOn: "2026-11-12",
    announcement: "11.11 — free delivery from PKR 2,500 + sets on glycerin bars",
    announcementHref: "/shop",
    bannerEyebrow: "11.11",
    bannerTitle: "Set savings on glycerin bars",
    bannerBody:
      "Duo, trio, and discovery pricing on Hydrating Glycerin Bars — plus free delivery from PKR 2,500.",
    ctaLabel: "Shop the sale",
    ctaHref: "/shop",
  },
];

function todayIso(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getActiveCampaign(now = new Date()): Campaign | null {
  const today = todayIso(now);
  return (
    campaigns.find((c) => c.startsOn <= today && today <= c.endsOn) ?? null
  );
}
