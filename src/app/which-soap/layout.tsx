import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Which soap is right for me?",
  description:
    "Semzi skin-type guide — pick handmade soap and hair rituals for dry, oily, sensitive, or scalp concerns.",
  path: "/which-soap",
});

export default function WhichSoapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
