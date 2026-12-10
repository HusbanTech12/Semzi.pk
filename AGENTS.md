<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all
differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Semzi — Agent Spec & Implementation Phases

**Brand:** Semzi — handmade natural soap (Pakistan).  
**Promise:** Natural Soap. Nothing Harsh.  
**Live:** www.semzi.store  
**Sources of truth for remaining work:**
1. This file (`AGENTS.md`)
2. `Semzi_Website_Audit.pdf` (business / SEO / conversion audit, 5 Dec 2026)
3. Engineering audit of this repo (security, APIs, incomplete wiring)

Agents must implement work **in phase order**. Do not start Phase N+1 until
Phase N acceptance criteria are met, unless the user explicitly overrides.

---

## Project Overview

Semzi is a handmade, natural soap brand. Brand assets (label + packaging)
establish a warm, artisanal, coastal-organic identity — cream backgrounds, a
burnished gold/tan surface, a flowing cursive wordmark ("Semzi"), and confident
collection naming. The site must read as a premium DTC skincare brand while
staying true to handmade, ingredient-forward, small-batch feel.

**Market rules (Pakistan):**
- Currency: **PKR** everywhere (never USD `$` in customer-facing UI)
- Primary payment: **Cash on Delivery (COD)** — first and default
- Also plan: JazzCash / Easypaisa, bank transfer, then card gateway
- Guest checkout allowed (account optional)
- Free delivery goal: **PKR 2,500** (wired in `commerce.ts`)
- WhatsApp is a first-class sales channel

---

## Tech Stack

- **Framework:** Next.js 16 App Router, Server Components by default
- **Backend:** Next.js API Routes (`src/app/api/**/route.ts`)
- **Auth:** Clerk (`@clerk/nextjs`) — sign-in/sign-up + middleware
- **Database:** Postgres (Supabase) via **Drizzle only** — no Supabase JS for app data
- **ORM:** Drizzle — schema at `src/db/schema.ts`, client at `src/db/index.ts`
- **Styling:** Tailwind CSS — no inline styles, no CSS modules
- **Animation:** Sitewide scroll = **GSAP + ScrollTrigger + Lenis** (`SmoothScrollProvider`, `PageScrollReveal`, `ScrollSection`). Micro-UI / hover = Framer Motion from `src/lib/animations.ts`
- **Icons:** Lucide React (+ `SocialGlyph` where Lucide lacks brand icons)
- **Language:** TypeScript strict — no `any`
- **Cart (current):** Client `localStorage` via `CartProvider` — DB cart exists but unused

---

## Design System

### Colors
```css
:root {
  --background: #FAF3E7;
  --surface: #FFFFFF;
  --surface-muted: #F1E6D3;
  --accent: #C79A56;
  --accent-strong: #A47C3B;
  --accent-subtle: #EADFC5;
  --foreground: #2B2118;
  --foreground-muted: #6B5D4D;
  --border: #E4D6BC;
  --destructive: #B4432E;
  --success: #4C7A5E;
}
```

### Typography
- **Wordmark / display:** Script or italic serif — logo and hero moments only
- **Headlines:** Fraunces / Playfair Display
- **Body:** DM Sans (or Inter) — UI, forms, INCI
- **Mono:** JetBrains Mono — prices and order/SKU numbers only

### Motion
Sitewide section scroll: GSAP ScrollTrigger + Lenis (`PageScrollReveal`
auto-animates `main section` / `[data-scroll-reveal]` / `[data-scroll-grid]`).
Other UI motion: Framer from `src/lib/animations.ts`. Respect reduced motion.

### Rules
- Mobile-first: `sm:640 md:768 lg:1024 xl:1280`
- No hardcoded colors — CSS variables / Tailwind theme
- `"use client"` only when necessary
- Images via `next/image`
- Drizzle only for DB — no raw SQL strings in app code (except one-off migrate tooling, which must be locked)

---

## Data Model (`src/db/schema.ts`)

| Table | Notes |
|-------|--------|
| `collections` | slug, name, description, hero_image_url |
| `products` | slug, pricing, ingredients, how_to_use, category, is_featured, collection_id |
| `product_images` | url, alt, sort_order |
| `product_variants` | sku, price_cents, inventory_count |
| `carts` / `cart_items` | Clerk user_id nullable; **UI currently ignores DB cart** |
| `orders` | status, money fields, shipping_address jsonb |
| `order_items` | variant_id, qty, price_cents_at_purchase |
| `reviews` | schema exists — UI largely unused |

Store only `clerk_user_id` as FK — never duplicate Clerk PII into Postgres.

**Order statuses (target):** `pending` → `processing` → `shipped` → `delivered` | `cancelled`  
COD orders start as `pending`. Never mark paid/confirmed without a real payment event.

**Shipping address jsonb (target keys):**  
`firstName`, `lastName`, `name`, `email`, `phone`, `line1`, `line2`, `city`, `state`, `postalCode`, `paymentMethod`

---

## Current state (baseline)

### Already in place (do not rebuild from scratch)
- Foundation: Next, Tailwind tokens, Clerk, Drizzle, Navbar, Footer, animations
- Core pages: Home, Shop, PDP, Collections, About, Contact, Cart, Checkout, Order success
- Commerce demo: localStorage cart → `POST /api/checkout` → orders in DB
- Admin UI: dashboard, products, orders, customers, analytics (auth is incomplete)
- WhatsApp + chat widgets, toasts, form validation helpers

### Critical gaps (remaining after Phase 0–7)
- Client photo/video capture per SKU and live GBP/Merchant Center claim (ops — see `docs/PHASE7_CONTENT_GROWTH.md`)
- Re-measure PageSpeed on production after deploy (target ≥ 85 mobile)

---

## Missing

> At-a-glance: every phase below is **not done yet**. Check off items inside
> each phase as they ship. When a phase’s acceptance criteria all pass, move it
> from Missing → Done (update the Status column).

| Phase | Status | What’s missing (summary) |
|-------|--------|---------------------------|
| **0 — Safe to sell** | ✅ Done | Migrate locked, admin allowlist, API auth, server prices, variant IDs, account PKR orders |
| **1 — Pakistan checkout** | ✅ Done | COD default, wallets/bank UI, free delivery PKR 2,500, PDP delivery/COD, Shop/Account CTA, guest COD |
| **2 — Trust & footer** | ✅ Done | Privacy, Terms, Shipping/Returns, FAQ, which-soap guide; footer regroup; claims copy; social; widget clearance |
| **3 — Homepage sells** | ✅ Done | Announcement bar, TrustBar/Testimonials wired, best sellers above collections, bundle banner, newsletter 10% offer, hero contrast |
| **4 — Product & AOV** | ✅ Done | Card weight/badges/unique blurbs, compare-at prices, PDP COD/WhatsApp/cross-sell, bundles, shop filters, search in nav, inventory decrement |
| **5 — SEO & AI** | ✅ Done | `robots.txt`, `sitemap.xml`, `llms.txt`, unique meta, JSON-LD, collection intros, crawlable HTML |
| **6 — Speed & polish** | ✅ Done | Hero video/LCP, PageSpeed ≥ 85, contrast, contact/newsletter persistence, auth brand layout, 404 polish, a11y |
| **7 — Content & growth** | ✅ Done | Photo/video library scaffolding, verified reviews UI, Journal blog, Merchant Center feed / GBP docs, seasonal campaigns |

### Missing by priority

**Do first (block ads until done)**
- [x] Phase 0 — security + honest totals
- [x] Phase 1 — COD checkout + delivery threshold

**Do next (trust before traffic)**
- [x] Phase 2 — legal/support pages + footer
- [x] Phase 3 — homepage order (offer + products first)

**Then (conversion + discovery)**
- [x] Phase 4 — cards, bundles, cart AOV
- [x] Phase 5 — SEO / AI crawler files

**After soft launch**
- [x] Phase 6 — speed + remaining stubs
- [x] Phase 7 — photos, reviews, content growth (ops assets ongoing — see `docs/PHASE7_CONTENT_GROWTH.md`)

### Done (foundation already shipped — not “Missing”)

These are **not** open phases; do not rebuild from scratch:
- Next.js / Clerk / Drizzle / design tokens / animations
- Home, Shop, PDP, Collections, About, Contact, Cart, Checkout shell, Order success
- localStorage cart → checkout API → orders table (demo path)
- Admin UI shell (allowlist gated)
- WhatsApp + chat widgets, toasts, form helpers

---

# Implementation Phases

Work these in order. Check boxes as items ship. Each phase lists **acceptance** —
do not call a phase done until acceptance passes.  
Keep the **Missing** table above in sync when a phase completes.

---

## Phase 0 — Make it safe to sell  
**Priority: Critical · Est: 3–5 days · Sources: Engineering audit**

Lock security and honest money math before ads or influencers.

### Tasks
- [x] **0.1** Remove or secret-protect `GET /api/migrate` (no public SQL runner)
- [x] **0.2** Admin role gate — allowlist Clerk user IDs in `middleware.ts` **and** every `/api/admin/*` route
- [x] **0.3** Auth-lock `/api/cart` and `/api/orders`; derive `userId` from Clerk session only — never from query/body
- [x] **0.4** Server-side `createOrder`: recalculate line prices, subtotal, shipping, total from DB variants — reject client-tampered amounts
- [x] **0.5** Cart stores real `product_variants.id` as `variantId`; no silent auto-create of default variants at checkout
- [x] **0.6** Align order `status` + shipping_address keys with admin UI (`pending`, `line1`, `postalCode`, `phone`)
- [x] **0.7** Account page: load real orders via `/api/orders` — PKR formatting, no hardcoded mock list
- [x] **0.8** Hide Admin nav link from non-admin users

### Acceptance
- [x] Random signed-in user cannot open `/admin` or call admin APIs (allowlist required)
- [x] `/api/migrate` returns 404 without secret + admin
- [x] Client totals ignored — amounts recalculated from DB
- [x] Account shows real DB orders in PKR

---

## Phase 1 — Pakistan checkout that converts  
**Priority: Critical · Est: 4–6 days · Sources: Audit PDF §4 checkout + Engineering**

### Tasks
- [x] **1.1** Payment step: **Cash on Delivery** first and pre-selected
- [x] **1.2** Secondary options (UI + order metadata): JazzCash / Easypaisa, bank transfer; card only if real gateway wired — never fake-charge
- [x] **1.3** COD orders → status `pending`; copy: “We confirm by WhatsApp/phone before dispatch”
- [x] **1.4** Required fields: first name, last name, phone, email, city, full street address
- [x] **1.5** Surface COD on PDP, cart drawer, and announcement (Phase 3) — “Pay when your order arrives”
- [x] **1.6** Free-delivery threshold: change **PKR 5,000 → PKR 2,500** (or approved margin figure) in cart context + copy
- [x] **1.7** Show delivery fee (and free-delivery goal) on product detail page
- [x] **1.8** Replace header “Get Started” with Shop / Account-aware CTA; ensure Clerk is **production** mode on live domain
- [x] **1.9** Guest checkout works without forced sign-up; optional attach to Clerk when signed in

### Acceptance
- [x] Guest can place a **COD** test order end-to-end
- [x] Admin sees order as `pending` with phone + full address
- [x] Single bar no longer needs ~8 units to reach free delivery (threshold ≤ 2,500 unless business overrides)
- [x] No card form that pretends to charge without a gateway

---

## Phase 2 — Trust, legal & footer  
**Priority: High · Est: 2–3 days · Sources: Audit PDF §4 + live evidence D3/D4**

### Tasks
- [x] **2.1** Real pages: `/privacy`, `/terms`, `/shipping` (Shipping & Returns / Refunds)
- [x] **2.2** FAQ: dedicated `/faq` or redirect to Contact FAQ anchors — no 404
- [x] **2.3** Replace “Size Guide” with “Which soap is right for me?” skin-type guide page
- [x] **2.4** Footer regroup: **Shop** (all collections + gift sets), **Company** (About, Journal later, Contact), **Support** (FAQ, Shipping, Returns, Privacy, Terms)
- [x] **2.5** Payment icons in footer: COD, JazzCash, Easypaisa, Card
- [x] **2.6** Align claims copy — footer must not say “Nothing synthetic” if INCI includes lab-made ingredients; prefer “simple, skin-friendly ingredients”
- [x] **2.7** Update social URLs to current handles (`@semzi._` / current Facebook) in `src/lib/contact.ts` / social config
- [x] **2.8** Fix floating WhatsApp + chat overlap on mobile content and desktop footer copyright/links

### Acceptance
- [x] Every footer link returns 200 with real content
- [x] Privacy + Terms readable before checkout
- [x] Widgets do not cover primary text or legal links

---

## Phase 3 — Homepage that sells  
**Priority: High · Est: 4–5 days · Sources: Audit PDF §3**

Recommended order (top → bottom):
1. Announcement bar  
2. Header  
3. Hero  
4. Trust strip  
5. **Best sellers** (above collections)  
6. Collections  
7. Bundle / offer banner  
8. Ethos + process  
9. Reviews / UGC  
10. Journal / newsletter  
11. Footer  

### Tasks
- [x] **3.1** Dismissible announcement bar (free delivery / COD / current offer; rotate ≤ 2 messages)
- [x] **3.2** Wire existing unused components: `TrustBar`, `Testimonials`, `CollectionShowcase` (or equivalent — `ShopByCategory`)
- [x] **3.3** Move Best Sellers **above** collections on `/`
- [x] **3.4** Bundle / offer banner (“Build your set”, trio pricing, seasonal)
- [x] **3.5** Newsletter: “Get 10% off your first order” + short privacy note (wire capture when backend ready)
- [x] **3.6** Hero: primary CTA “Shop Best Sellers”; mobile contrast overlay; shorten edge-running microcopy
- [x] **3.7** Reduce double brand loaders; prefer skeletons; defer hero video after first paint where possible

### Acceptance
- [x] First viewport + one scroll shows offer/trust + products before long ethos
- [x] Trust strip includes COD
- [x] Best sellers appear before collection tiles

---

## Phase 4 — Product, cart & AOV  
**Priority: High · Est: 5–7 days · Sources: Audit PDF §2–4 + AGENTS shop/PDP**

### Tasks
- [x] **4.1** Product cards: weight (e.g. 100 g), badge (Best Seller / New / Gift), star rating when available, unique scent/skin blurb (not identical copy), quick add
- [x] **4.2** `PriceDisplay` compare-at / sale styling for honest promotions only
- [x] **4.3** PDP: shipping accordion, COD note, WhatsApp order CTA, “Pairs well with” cross-sell
- [x] **4.4** Cart / drawer: free-delivery progress, applied bundle savings line, WhatsApp checkout assist
- [x] **4.5** Bundles: Duo / Trio / Discovery set products + pricing rules (confirm costs with client)
- [x] **4.6** Shop filters: collection + scent/type + price + in-stock (stretch: skin concern)
- [x] **4.7** Nav: search entry + account link; sticky header with cart count
- [x] **4.8** Inventory: decrement on successful order; reject oversell

### Acceptance
- [x] Cards show weight + distinct benefit line
- [x] Cart shows progress to free delivery at new threshold
- [x] At least one live bundle or set offer path exists (or documented deferral with client costs)

---

## Phase 5 — SEO & AI visibility  
**Priority: High · Est: 3–4 days · Sources: Audit PDF §1**

### Tasks
- [x] **5.1** `public/robots.txt` — Allow `/`; Disallow `/cart`, `/checkout`, `/account`; allow major AI/search bots; link sitemap
- [x] **5.2** Dynamic `sitemap.xml` (home, shop, collections, products)
- [x] **5.3** `public/llms.txt` — brand summary, shop links, PKR, COD, contact
- [x] **5.4** Unique `title` + meta description per page and product (≤ ~60 / 150–160 chars)
- [x] **5.5** Canonical URLs + Organization + Product JSON-LD (PKR, availability)
- [x] **5.6** Image SEO: descriptive alts; prefer WebP/AVIF; sensible file names
- [x] **5.7** Thin collections: 100–150 word intro + buying guidance + short FAQ
- [x] **5.8** Ensure critical product facts are in HTML (not JS-only) for AI crawlers

### Acceptance
- [x] `/robots.txt`, `/sitemap.xml`, `/llms.txt` load as plain text/XML
- [x] Shop/product pages no longer share identical OG/home meta
- [x] Product schema present on PDP

---

## Phase 6 — Speed, polish & remaining stubs  
**Priority: Medium · Est: 3–5 days · Sources: Audit PDF §6 PageSpeed + engineering stubs**

### Tasks
- [x] **6.1** Compress/lazy hero video; poster image; mobile crop; target LCP &lt; 2.5s
- [x] **6.2** Cut unused JS; optimize images (PageSpeed mobile Performance ≥ 85 target)
- [x] **6.3** Contrast fixes (gold on cream; hero text over video)
- [x] **6.4** Contact form persistence (email API or store + notify) — not toast-only
- [x] **6.5** Newsletter capture persistence + first-order coupon flow (if offering 10%)
- [x] **6.6** Auth pages: brand split layout + Semzi Clerk appearance
- [x] **6.7** 404: brand illustration, working search or useful links, Navbar/Footer
- [x] **6.8** Accessibility pass: 44px taps, focus rings, alts, reduced motion

### Acceptance
- [x] Re-run PageSpeed on home — mobile Performance improved vs baseline 56
- [x] Contact submit persists or emails; no silent toast-only in production
- [x] Contrast issues called out in PDF screenshots addressed

---

## Phase 7 — Content & growth (ongoing)  
**Priority: Medium · Not a launch blocker · Sources: Audit PDF §5 + §2**

- [x] Photo library: 6–7 shots per SKU (packshot, ingredients, lather, lifestyle, hand-size, gift, INCI) — structure + checklist in `docs/PHASE7_CONTENT_GROWTH.md` / `_SHOT_LIST.txt` (client assets ongoing)
- [x] Video: hero loop deferred + poster; making-of / UGC paths documented for client drop-in
- [x] Real reviews / UGC (never invent ratings) — DB-backed published reviews only + Instagram CTA
- [x] Journal / blog biweekly; link to collections — `/journal`
- [x] Google Business Profile + Merchant Center free listings — feed at `/api/feeds/google-merchant` + GBP steps in docs
- [x] Seasonal campaigns (winter, Ramadan/Eid, weddings, 11.11) — `src/lib/campaigns.ts`
- [x] Optional subscribe-and-save for hair/cream SKUs — PDP option + WhatsApp confirm flow
- [x] Track monthly: conversion, AOV, ATC rate, organic sessions, CWV, newsletter signups — `src/lib/analytics.ts`

---

## Suggested calendar

| Week | Focus |
|------|--------|
| 1 | Phase **0** + start Phase **1** |
| 2 | Finish Phase **1** + Phase **2** |
| 3 | Phase **3** + start Phase **4** |
| 4 | Finish Phase **4** + Phase **5** |
| 5 | Phase **6** → soft launch / ads |
| Ongoing | Phase **7** |

```
Phase 0–1  →  can take money safely (COD)
Phase 2–3  →  trustworthy enough for ads
Phase 4–5  →  converts + gets found
Phase 6–7  →  speed, quality, growth
```

---

## Component contracts (keep / extend)

- **`ProductCard`** — image swap, name, `PriceDisplay`, weight, badge, quick-add, optional rating
- **`PriceDisplay`** — `priceCents`, optional `compareAtCents`, PKR mono formatting
- **`CartDrawer`** — qty controls, free-delivery progress, COD reminder, checkout CTA
- **`IngredientList`** — INCI small-caps block
- **`CautionNotice`** — packaging-style safety callout
- **`CollectionBanner`** — tan-gold band treatment
- **`AnnouncementBar`** — (Phase 3) one-line offer/COD/delivery, dismissible
- **`PaymentMethodPicker`** — (Phase 1) COD first, then wallets / bank / card

---

## Homepage section checklist (Phase 3 target)

| Section | Notes |
|---------|--------|
| Announcement bar | Free delivery / COD / offer |
| Hero | “Natural Soap. Nothing Harsh.” + Shop Best Sellers |
| Trust strip | Handmade · Sulfate/paraben free · Cruelty-free · COD |
| Best sellers | 4 cards, above collections |
| Collections | Photo tiles + product count |
| Bundle banner | Duo/Trio/Discovery savings |
| Ethos | Story + optional process video |
| Social proof | Reviews / UGC |
| Newsletter | 10% first-order incentive |
| Footer | Fixed link groups + payment icons |

---

## Open decisions (update when client confirms)

| Topic | Current decision | Needs |
|-------|------------------|--------|
| Payment | **COD first**; wallets/bank next; card via gateway later | Gateway choice if cards go live |
| Free delivery | Target **PKR 2,500** | Confirm vs packaging + courier cost |
| Bundle prices | Live Duo 1,299 / Trio 1,899 / Discovery 2,999 on glycerin bars (+ gift-set PDPs) | Final cost sheet from Semzi to lock margins |
| Guest checkout | **Allowed** | Keep unless fraud forces accounts |
| Reviews | Prefer real / seeded verified — never fake | Collection process |
| Admin users | Allowlist Clerk IDs | Provide owner Clerk user id(s) for Phase 0.2 |

---

## Agent working rules for this roadmap

1. When the user says “start Phase N”, implement **that phase’s tasks** and stop at acceptance — do not silently expand scope.
2. Prefer fixing existing files over parallel rewrites.
3. Match contact-form polish patterns for any new forms (First/Last name, `FormField`, toasts).
4. Never reintroduce fake card charging.
5. Never leave dead `#` or 404 footer links after Phase 2.
6. After substantive commerce changes, verify: place COD order → appears in admin → account history (if signed in).
7. Push / commit only when the user asks.
8. Read `node_modules/next/dist/docs/` before using unfamiliar Next APIs.

---

## Reference files

| Path | Role |
|------|------|
| `Semzi_Website_Audit.pdf` | SEO, offers, layout, COD, PageSpeed, live bugs |
| `src/lib/db-queries.ts` | Products + `createOrder` |
| `src/lib/admin-queries.ts` | Admin data layer |
| `src/context/cart-context.tsx` | Cart, PKR, shipping threshold |
| `src/app/checkout/page.tsx` | Checkout UI |
| `src/app/api/checkout/route.ts` | Order create API |
| `middleware.ts` | Clerk + admin protection |
| `src/lib/contact.ts` | Phone, email, social links |
