import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description:
    "Semzi delivery across Pakistan, free-shipping threshold, Cash on Delivery, and our 30-day returns policy.",
};

export default function ShippingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
