import { contactLinks } from "@/lib/contact";
import { formatOrderPkr } from "@/lib/commerce";
import { absoluteUrl } from "@/lib/seo";

export function whatsappHref(message: string): string {
  return `${contactLinks.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function productWhatsAppMessage(product: {
  name: string;
  slug: string;
  priceCents: number;
}): string {
  return [
    `Hi Semzi — I'd like to order ${product.name}.`,
    `Product: ${absoluteUrl(`/product/${product.slug}`)}`,
    `Price: ${formatOrderPkr(product.priceCents)}`,
    "Please confirm COD and delivery.",
  ].join("\n");
}

export function cartWhatsAppMessage(
  items: { name: string; quantity: number; priceCents: number }[],
  totalCents: number
): string {
  const lines = items.map(
    (item) =>
      `• ${item.name} × ${item.quantity} — ${formatOrderPkr(item.priceCents * item.quantity)}`
  );
  return [
    "Hi Semzi — I need help with my cart / checkout.",
    "",
    ...lines,
    "",
    `Subtotal: ${formatOrderPkr(totalCents)}`,
    "Cash on Delivery preferred.",
  ].join("\n");
}
