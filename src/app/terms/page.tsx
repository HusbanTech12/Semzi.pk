import Link from "next/link";
import SupportPageShell from "@/components/SupportPageShell";
import ProseSections from "@/components/ProseSections";
import { contactInfo, contactLinks } from "@/lib/contact";
import { formatFreeShippingThreshold, formatOrderPkr, SHIPPING_CENTS } from "@/lib/commerce";

const freeDelivery = formatFreeShippingThreshold();
const shippingFee = formatOrderPkr(SHIPPING_CENTS);

const sections = [
  {
    id: "agreement",
    title: "Agreement",
    paragraphs: [
      "By using the Semzi website or placing an order, you agree to these Terms of Service and our Privacy Policy. If you do not agree, please do not use the site or place an order.",
    ],
  },
  {
    id: "products",
    title: "Products & descriptions",
    paragraphs: [
      "Semzi sells handmade natural soap and related wash-off rituals. Colours, scent intensity, and bar shape can vary slightly between small batches — that is part of handmade production. We aim for accurate photos and INCI lists; if something looks wrong on arrival, contact us promptly.",
      "Prices are shown in Pakistani Rupees (PKR). We recalculate order totals from our catalogue at checkout so displayed cart totals remain honest.",
    ],
  },
  {
    id: "orders",
    title: "Orders & confirmation",
    paragraphs: [
      "Submitting an order is an offer to buy. For Cash on Delivery and most other methods, we confirm by WhatsApp or phone before dispatch. We may cancel or refuse an order if stock is unavailable, details look fraudulent, or we cannot reach you at the phone number provided.",
    ],
  },
  {
    id: "payment",
    title: "Payment",
    paragraphs: [
      "Available methods may include Cash on Delivery (default), JazzCash, Easypaisa, bank transfer, and card payment via a bank payment link when offered. COD means you pay the courier when the order arrives. Wallet, bank, and card options are completed using the instructions we send after you place the order — we do not charge cards directly on this site unless a live gateway is clearly connected.",
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    paragraphs: [
      `We currently ship within Pakistan. Standard delivery is typically 3–5 business days after confirmation. Orders at or above ${freeDelivery} qualify for free delivery; otherwise a shipping fee of ${shippingFee} applies unless we state otherwise. More detail is on our Shipping & Returns page.`,
    ],
  },
  {
    id: "returns",
    title: "Returns & refunds",
    paragraphs: [
      "Please read Shipping & Returns for the full policy. In short: contact us within 30 days of delivery if you are unsatisfied; products should be at least 75% unused. Damaged or incorrect items will be replaced or refunded after we verify the issue.",
    ],
  },
  {
    id: "accounts",
    title: "Accounts",
    paragraphs: [
      "You may check out as a guest. If you create an account, you are responsible for keeping login details secure and for activity under your account. Notify us if you suspect unauthorised access.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    paragraphs: [
      "Do not misuse the site — including attempting to disrupt service, scrape content at abusive volume, submit false order details, or use the shop for unlawful purposes.",
    ],
  },
  {
    id: "liability",
    title: "Disclaimer & liability",
    paragraphs: [
      "Products are for external use as directed on the label. Patch-test if you have sensitive skin. Semzi is not liable for indirect or consequential losses to the fullest extent allowed by Pakistani law. Our total liability for a given order is limited to the amount you paid for that order.",
    ],
  },
  {
    id: "law",
    title: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of Pakistan. Disputes will first be addressed in good faith via WhatsApp or email; unresolved disputes may be brought before courts of competent jurisdiction in Pakistan.",
    ],
  },
];

export default function TermsPage() {
  return (
    <SupportPageShell
      eyebrow="Legal"
      title="Terms of Service"
      description="The ground rules for shopping Semzi — orders, payment, delivery, and fair use of the site."
    >
      <p className="mb-10 text-sm text-foreground-muted">
        Last updated: 8 December 2026
      </p>
      <ProseSections sections={sections} />
      <div className="mt-12 space-y-4 rounded-2xl border border-border/70 bg-surface p-6 card-glow-brown">
        <h2 className="font-serif text-xl text-foreground">Related</h2>
        <ul className="space-y-2 text-sm text-foreground-muted">
          <li>
            <Link
              href="/privacy"
              className="font-medium text-accent-strong underline-offset-2 hover:underline"
            >
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link
              href="/shipping"
              className="font-medium text-accent-strong underline-offset-2 hover:underline"
            >
              Shipping & Returns
            </Link>
          </li>
          <li>
            <a
              href={contactLinks.email}
              className="font-medium text-accent-strong underline-offset-2 hover:underline"
            >
              {contactInfo.email}
            </a>
          </li>
        </ul>
      </div>
    </SupportPageShell>
  );
}
