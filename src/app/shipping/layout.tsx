import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shipping & Returns",
  description:
    "Semzi delivery across Pakistan, free shipping from PKR 2,500, Cash on Delivery, and our returns policy.",
  path: "/shipping",
});

export default function ShippingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
