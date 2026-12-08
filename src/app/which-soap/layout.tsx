import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Which soap is right for me?",
  description:
    "Semzi skin-type guide — pick handmade soap and hair rituals for dry, oily, sensitive, combination, or scalp concerns.",
};

export default function WhichSoapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
