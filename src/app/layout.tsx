import type { Metadata } from "next";
import { DM_Sans, Playfair_Display, Instrument_Serif } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { CartProvider } from "@/context/cart-context";
import AnnouncementBar from "@/components/AnnouncementBar";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import PageScrollReveal from "@/components/PageScrollReveal";
import ChatWidget from "@/components/ChatWidget";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import Toaster from "@/components/Toaster";
import JsonLd from "@/components/JsonLd";
import { getSiteUrl, organizationJsonLd } from "@/lib/seo";
import { semziClerkAppearance } from "@/lib/clerk-appearance";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Semzi | Natural Soap. Nothing Harsh.",
    template: "%s | Semzi",
  },
  description:
    "Handmade natural soap from Pakistan in PKR. Full INCI transparency, Cash on Delivery, and free delivery from PKR 2,500.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Semzi | Natural Soap. Nothing Harsh.",
    description:
      "Handmade natural soap from Pakistan — glycerin bars, cream soap, and hair rituals. COD in PKR.",
    url: siteUrl,
    siteName: "Semzi",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/images/products-img/hydrating-glycerin-hero.png",
        alt: "Semzi handmade natural glycerin soap collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Semzi | Natural Soap. Nothing Harsh.",
    description:
      "Handmade natural soap from Pakistan — glycerin bars, cream soap, and hair rituals. COD in PKR.",
    images: ["/images/products-img/hydrating-glycerin-hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={semziClerkAppearance}
      localization={{
        signUp: {
          start: {
            title: "Semzi",
            subtitle: "Welcome! Please fill in the details to get started.",
          },
        },
      }}
    >
      <html
        lang="en"
        className={`${dmSans.variable} ${playfair.variable} ${instrumentSerif.variable} antialiased`}
      >
        <body className="min-h-full">
          <JsonLd data={organizationJsonLd()} />
          <CartProvider>
            <SmoothScrollProvider />
            <PageScrollReveal />
            <AnnouncementBar />
            <div className="page-shell">{children}</div>
            <WhatsAppWidget />
            <ChatWidget />
            <Toaster />
          </CartProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
