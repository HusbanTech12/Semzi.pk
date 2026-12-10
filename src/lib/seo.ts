import type { Metadata } from "next";
import { contactInfo, contactLinks } from "@/lib/contact";
import { formatOrderPkr } from "@/lib/commerce";

/** Live storefront host — override with NEXT_PUBLIC_SITE_URL in production. */
export const DEFAULT_SITE_URL = "https://www.semzi.store";

export function getSiteUrl(): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (fromEnv) {
    return fromEnv.startsWith("http") ? fromEnv.replace(/\/$/, "") : `https://${fromEnv.replace(/\/$/, "")}`;
  }
  return DEFAULT_SITE_URL;
}

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Truncate for meta description (~150–160 chars). */
export function truncateMeta(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

/** Truncate for title (~60 chars before template suffix). */
export function truncateTitle(text: string, max = 55): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trim()}…`;
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const title = truncateTitle(input.title);
  const description = truncateMeta(input.description);
  const url = absoluteUrl(input.path);
  const image = input.image ? absoluteUrl(input.image) : absoluteUrl("/images/products-img/hydrating-glycerin-hero.png");

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: input.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: `${title} | Semzi`,
      description,
      url,
      siteName: "Semzi",
      locale: "en_PK",
      type: "website",
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Semzi`,
      description,
      images: [image],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Semzi",
    url: getSiteUrl(),
    description:
      "Handmade natural soap from Pakistan. Natural Soap. Nothing Harsh. Cash on Delivery in PKR.",
    email: contactInfo.email,
    telephone: `+${contactInfo.phoneE164}`,
    sameAs: [contactLinks.instagram, contactLinks.facebook],
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK",
    },
  };
}

export function productJsonLd(product: {
  name: string;
  slug: string;
  description: string;
  images: string[];
  priceCents: number;
  inStock: boolean;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: truncateMeta(product.description, 300),
    sku: product.slug,
    category: product.category,
    image: product.images.map((src) => absoluteUrl(src)),
    brand: {
      "@type": "Brand",
      name: "Semzi",
    },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.slug}`),
      priceCurrency: "PKR",
      price: (product.priceCents / 100).toFixed(2),
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Semzi",
      },
    },
  };
}

export function collectionJsonLd(collection: {
  name: string;
  slug: string;
  description: string;
  heroImageUrl: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: collection.name,
    description: truncateMeta(collection.description, 300),
    url: absoluteUrl(`/collections/${collection.slug}`),
    image: absoluteUrl(collection.heroImageUrl),
    isPartOf: {
      "@type": "WebSite",
      name: "Semzi",
      url: getSiteUrl(),
    },
  };
}

export function formatPriceLabel(priceCents: number): string {
  return formatOrderPkr(priceCents);
}
