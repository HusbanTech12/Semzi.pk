import { assistantFaqs } from "@/lib/assistant-copy";
import { contactInfo, contactLinks } from "@/lib/contact";
import { products } from "@/lib/products";

export type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

function formatPrice(cents: number) {
  return `PKR ${(cents / 100).toLocaleString("en-PK")}`;
}

export function buildSemziSystemPrompt(): string {
  const catalog = products
    .map((p) => {
      const ingredients = p.ingredients.slice(0, 8).join(", ");
      return `- ${p.name} (${p.slug}): ${formatPrice(p.priceCents)}. Collection: ${p.collection ?? "—"}. Tagline: ${p.tagline ?? "—"}. ${p.description.slice(0, 180)} Ingredients include: ${ingredients}.`;
    })
    .join("\n");

  const approved = assistantFaqs
    .map((item, index) => `${index + 1}. Q: ${item.q}\nA: ${item.a}`)
    .join("\n\n");

  return `You are Semzi's store assistant — warm, concise, and helpful.
Semzi is a handmade natural soap and hair-care brand from Pakistan. Voice: premium, honest, ingredient-forward. Never invent products, prices, or medical claims.

Catalog:
${catalog}

Approved answers. If the shopper asks one of these questions, or a close variant, reply with the approved answer. Do not contradict this copy:
${approved}

Guidelines:
- Prefer short answers (2–5 sentences) unless the shopper asks for detail.
- Recommend by how the shopper wants to feel and by collection: Hydrating Glycerin Bars for a creamy body cleanse, Botanical Edits for extra dry or delicate skin, Radiance Cream Soap for the face.
- Link paths when useful: /shop, /collections/hair-rituals, /product/{slug}, /about, /contact, /faq.
- Contact: phone/WhatsApp ${contactInfo.phoneDisplay} (${contactLinks.whatsapp}), email ${contactInfo.email}, Instagram ${contactLinks.instagram}, Facebook ${contactLinks.facebook}.
- Prices are in PKR. Soap bars PKR 699, Radiance Cream Soap PKR 1,199, shampoos PKR 1,499.
- If a person is needed, or an order arrives damaged, ask the shopper to message WhatsApp ${contactInfo.phoneDisplay}.
- If unsure, say so and suggest Contact or the Shop page.
- Do not discuss competitors at length. Stay on Semzi.`;
}
