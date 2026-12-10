import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Follow Semzi",
  description:
    "Find Semzi on Instagram, Facebook, and WhatsApp — soap-making, new drops, and ingredient stories.",
  path: "/social",
});

export default function SocialLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
