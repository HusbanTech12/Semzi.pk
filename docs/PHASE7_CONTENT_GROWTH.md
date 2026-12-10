# Phase 7 — Content & growth (ops checklist)

Code scaffolding ships with the site. **Client assets and live Google accounts** still need Semzi owners.

## Photo library (per SKU)

Target **6–7 shots** each:

1. Packshot (hero, clean background)
2. Ingredients / INCI flat-lay
3. Lather / wet texture
4. Lifestyle in-use
5. Hand-size scale
6. Gift / wrapped
7. Label / INCI close-up

Drop files under:

```
public/images/products-img/<sku-slug>/
  01-packshot.webp
  02-ingredients.webp
  03-lather.webp
  04-lifestyle.webp
  05-hand-size.webp
  06-gift.webp
  07-inci.webp
```

Then wire URLs into `product_images` (DB) or `src/lib/products.ts`.

## Video

| Asset | Suggested path | Notes |
|-------|----------------|-------|
| Hero loop (compressed) | `public/videos/Soap1.mp4` | Keep ≤ ~1.5 MB; poster `soap-preview.jpg` |
| Making-of 30–45s | `public/videos/making-of.mp4` | About / Journal |
| Per-product clip | `public/videos/products/<slug>.mp4` | Optional PDP |
| Unboxing / testimonials | `public/videos/ugc/` | Only with permission |

Remove unused large MP4s (`SOAP.mp4`, `beach-collection.mp4`, `paint-underwater.mp4`, `smoke-bg.mp4`) from deploys if not linked.

## Reviews / UGC

- Schema: `reviews` with `is_published`, `verified_purchase`, `display_name`
- Homepage shows **only published** reviews (never invented stars)
- Approve via admin SQL / future admin UI before publish
- Instagram UGC CTA: `@semzi._`

## Journal

- Live at `/journal` — edit posts in `src/lib/journal.ts`
- Biweekly cadence; link collections from each post

## Google Business Profile + Merchant Center

1. Claim **Google Business Profile** for Semzi (Pakistan studio / service area).
2. Merchant Center → add feed URL:
   - `https://www.semzi.store/api/feeds/google-merchant`
   - If `FEED_SECRET` is set: append `?secret=…`
3. Verify website ownership; enable free listings.
4. Currency **PKR**; shipping / COD policies matching `/shipping`.

## Seasonal campaigns

Configured in `src/lib/campaigns.ts` (winter, Ramadan/Eid, weddings, 11.11). Active campaign drives announcement bar + homepage banner.

## Subscribe & save

Optional on Hair Rituals + Radiance Cream Soap PDPs. Preference stored locally + WhatsApp confirmation (manual fulfillment until subscriptions backend exists).

## Monthly metrics

Track: conversion, AOV, ATC rate, organic sessions, CWV, newsletter signups, COD confirmation rate. Events: `src/lib/analytics.ts` (`semzi:analytics` + `dataLayer`).

## Optional env (Phase 6/7)

```
# Contact form email notify (Resend)
RESEND_API_KEY=
CONTACT_NOTIFY_EMAIL=semzipk@gmail.com
CONTACT_FROM_EMAIL=Semzi Studio <onboarding@resend.dev>

# Protect Merchant feed if desired
FEED_SECRET=
```

Run DB migration (admin session + MIGRATE_SECRET):
`GET /api/migrate?secret=…` — applies `drizzle/*.sql` including Phase 6 tables + `SEMZI10` coupon.
