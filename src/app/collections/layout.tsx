import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Soap Collections",
  description:
    "Explore Semzi collections — hydrating glycerin bars, botanical edits, radiance cream soap, hair rituals, and gift sets.",
  path: "/collections",
});

export default function CollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
