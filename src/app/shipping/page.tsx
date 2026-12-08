import Link from "next/link";
import SupportPageShell from "@/components/SupportPageShell";
import ProseSections from "@/components/ProseSections";
import { contactInfo, contactLinks } from "@/lib/contact";
import {
  formatFreeShippingThreshold,
  formatOrderPkr,
  SHIPPING_CENTS,
} from "@/lib/commerce";

const freeDelivery = formatFreeShippingThreshold();
const shippingFee = formatOrderPkr(SHIPPING_CENTS);

const sections = [
  {
    id: "delivery",
    title: "Delivery across Pakistan",
    paragraphs: [
      "We ship handmade soap and hair rituals nationwide. After we confirm your order (usually by WhatsApp or phone), standard delivery takes about 3–5 business days depending on your city and courier capacity. Remote areas may take a little longer — we will tell you if that applies.",
    ],
  },
  {
    id: "free-delivery",
    title: "Delivery fees & free threshold",
    paragraphs: [
      `Orders of ${freeDelivery} or more ship free. Below that, a flat shipping fee of ${shippingFee} is added at checkout. Your cart and product pages show progress toward free delivery so there are no surprises.`,
    ],
  },
  {
    id: "cod",
    title: "Cash on Delivery",
    paragraphs: [
      "COD is available on most orders. Pay the courier when your parcel arrives. We confirm COD orders before dispatch — please keep your phone reachable. If we cannot verify an order, we may hold or cancel it to protect both you and our studio.",
    ],
  },
  {
    id: "other-payments",
    title: "Wallets, bank transfer & card",
    paragraphs: [
      "JazzCash, Easypaisa, bank transfer, and card (when offered) are completed with details we send after you place the order. Please share the payment screenshot on WhatsApp so we can pack promptly. Orders unpaid after a reasonable window may be cancelled.",
    ],
  },
  {
    id: "returns",
    title: "Returns & exchanges",
    paragraphs: [
      "If a bar or ritual is not right for you, contact us within 30 days of delivery. Products should be at least 75% unused and in resaleable condition. Approved returns can be refunded or exchanged for another Semzi product. Return shipping for change-of-mind may be your responsibility unless we advise otherwise.",
    ],
  },
  {
    id: "damaged",
    title: "Damaged or wrong items",
    paragraphs: [
      "If your parcel arrives damaged, leaking, or incorrect, message us with photos within 48 hours of delivery. We will arrange a replacement or refund once we confirm the issue — you should not be left with a broken bar.",
    ],
  },
  {
    id: "refunds",
    title: "Refunds",
    paragraphs: [
      "Approved refunds are issued to the original payment method where possible. COD refunds may be completed via bank transfer or JazzCash/Easypaisa after we receive return confirmation. Refund timing depends on your bank or wallet provider.",
    ],
  },
];

export default function ShippingPage() {
  return (
    <SupportPageShell
      eyebrow="Support"
      title="Shipping & Returns"
      description={`Free delivery from ${freeDelivery}. Cash on Delivery available. Straightforward returns within 30 days.`}
    >
      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Free delivery", value: `From ${freeDelivery}` },
          { label: "Standard transit", value: "3–5 business days" },
          { label: "Returns window", value: "30 days" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-border/70 bg-surface px-4 py-5 text-center card-glow-brown"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              {item.label}
            </p>
            <p className="mt-2 font-serif text-lg text-foreground">{item.value}</p>
          </div>
        ))}
      </div>

      <ProseSections sections={sections} />

      <div className="mt-12 rounded-2xl border border-border/70 bg-surface p-6 card-glow-brown">
        <h2 className="font-serif text-xl text-foreground">Need help with an order?</h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
          WhatsApp{" "}
          <a
            href={contactLinks.whatsapp}
            className="font-medium text-accent-strong underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {contactInfo.phoneDisplay}
          </a>{" "}
          or visit{" "}
          <Link
            href="/faq"
            className="font-medium text-accent-strong underline-offset-2 hover:underline"
          >
            FAQ
          </Link>{" "}
          and{" "}
          <Link
            href="/contact"
            className="font-medium text-accent-strong underline-offset-2 hover:underline"
          >
            Contact
          </Link>
          .
        </p>
      </div>
    </SupportPageShell>
  );
}
