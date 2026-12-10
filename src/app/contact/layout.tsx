import type { Metadata } from "next";
import { contactInfo } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Semzi",
  description: `Questions about ingredients, shipping, or your order? Email ${contactInfo.email} or WhatsApp ${contactInfo.phoneDisplay}.`,
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
