import Link from "next/link";
import SupportPageShell from "@/components/SupportPageShell";
import ProseSections from "@/components/ProseSections";
import { contactInfo, contactLinks } from "@/lib/contact";

const sections = [
  {
    id: "who-we-are",
    title: "Who we are",
    paragraphs: [
      "Semzi is a handmade natural soap brand based in Pakistan. This Privacy Policy explains what information we collect when you browse or order from our website, how we use it, and the choices you have.",
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    paragraphs: [
      "We only collect what we need to fulfil orders, answer questions, and improve the shop.",
    ],
    bullets: [
      "Account details if you sign in (managed by our auth provider; we store your account ID, not your password).",
      "Order details: name, phone, email, shipping address, payment method preference, and products ordered.",
      "Messages you send via WhatsApp, email, contact form, or on-site chat.",
      "Basic technical data such as browser type and pages viewed (for security and site performance).",
    ],
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    paragraphs: ["We use your information to:"],
    bullets: [
      "Confirm, pack, and deliver orders — including COD verification by WhatsApp or phone.",
      "Send order updates and respond to support requests.",
      "Improve product pages, shipping, and checkout (aggregated insights where possible).",
      "Send journal or offer emails only if you subscribe — you can unsubscribe any time.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing with others",
    paragraphs: [
      "We do not sell your personal information. We may share limited details with:",
    ],
    bullets: [
      "Courier partners, so they can deliver your order.",
      "Payment facilitators when you choose JazzCash, Easypaisa, bank transfer, or card (we never store full card numbers on our servers).",
      "Service providers that host our website, database, or authentication — under confidentiality obligations.",
      "Authorities if required by Pakistani law.",
    ],
  },
  {
    id: "retention",
    title: "Retention & security",
    paragraphs: [
      "Order records are kept as long as needed for fulfilment, accounting, and dispute resolution. We apply reasonable technical and organisational measures to protect your data, but no online transmission is perfectly secure.",
    ],
  },
  {
    id: "your-choices",
    title: "Your choices",
    paragraphs: [
      "You may request access to, correction of, or deletion of personal data we hold about you (subject to legal retention needs for completed orders). Contact us using the details below. Newsletter subscribers can opt out via the link in any email or by messaging us.",
    ],
  },
  {
    id: "children",
    title: "Children",
    paragraphs: [
      "Our shop is intended for adults. We do not knowingly collect personal information from children under 16. If you believe a child has provided data, please contact us so we can delete it.",
    ],
  },
  {
    id: "updates",
    title: "Updates to this policy",
    paragraphs: [
      "We may update this page when our practices change. The “Last updated” date at the top will change when we do. Continued use of the site after an update means you accept the revised policy.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <SupportPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      description="Clear rules for how Semzi handles your details when you browse, message us, or place an order."
    >
      <p className="mb-10 text-sm text-foreground-muted">
        Last updated: 8 December 2026
      </p>
      <ProseSections sections={sections} />
      <div className="mt-12 rounded-2xl border border-border/70 bg-surface p-6 card-glow-brown">
        <h2 className="font-serif text-xl text-foreground">Contact</h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
          Questions about privacy? Email{" "}
          <a
            href={contactLinks.email}
            className="font-medium text-accent-strong underline-offset-2 hover:underline"
          >
            {contactInfo.email}
          </a>{" "}
          or WhatsApp{" "}
          <a
            href={contactLinks.whatsapp}
            className="font-medium text-accent-strong underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {contactInfo.phoneDisplay}
          </a>
          . You can also use our{" "}
          <Link
            href="/contact"
            className="font-medium text-accent-strong underline-offset-2 hover:underline"
          >
            contact form
          </Link>
          .
        </p>
      </div>
    </SupportPageShell>
  );
}
