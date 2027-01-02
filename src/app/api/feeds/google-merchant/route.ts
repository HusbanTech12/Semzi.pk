import { NextResponse } from "next/server";
import { products } from "@/lib/products";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";

/**
 * Google Merchant Center free product listings feed (RSS 2.0 + g: namespace).
 * Import URL in Merchant Center → Products → Feeds.
 * Protect with FEED_SECRET query param when set.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const expected = process.env.FEED_SECRET?.trim();
  if (expected) {
    const secret = url.searchParams.get("secret");
    if (secret !== expected) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const site = getSiteUrl();
  const items = products
    .filter((p) => p.inStock !== false)
    .map((p) => {
      const pricePkr = (p.priceCents / 100).toFixed(2);
      const image = p.images[0]
        ? p.images[0].startsWith("http")
          ? p.images[0]
          : absoluteUrl(p.images[0])
        : absoluteUrl("/images/products-img/collections/hydrating-glycerin-bars.webp");
      const availability = p.inStock === false ? "out of stock" : "in stock";
      const title = escapeXml(p.name);
      const description = escapeXml(
        (p.tagline || p.description || p.name).slice(0, 5000)
      );

      return `    <item>
      <g:id>${escapeXml(p.slug)}</g:id>
      <g:title>${title}</g:title>
      <g:description>${description}</g:description>
      <g:link>${absoluteUrl(`/product/${p.slug}`)}</g:link>
      <g:image_link>${escapeXml(image)}</g:image_link>
      <g:availability>${availability}</g:availability>
      <g:price>${pricePkr} PKR</g:price>
      <g:brand>Semzi</g:brand>
      <g:condition>new</g:condition>
      <g:product_type>${escapeXml(p.collection || p.category)}</g:product_type>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Semzi Products</title>
    <link>${site}</link>
    <description>Handmade natural soap from Pakistan — prices in PKR, Cash on Delivery available.</description>
${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
