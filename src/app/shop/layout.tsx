import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shop All Soaps & Hair Rituals",
  description:
    "Browse Semzi handmade glycerin bars, cream soap, botanical edits, hair rituals, and gift sets in PKR with Cash on Delivery.",
  path: "/shop",
});

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
