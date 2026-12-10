import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Story & Ethos",
  description:
    "Semzi handcrafts natural soap in Pakistan — small batches, honest INCI lists, and skin-friendly formulas. Natural Soap. Nothing Harsh.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
