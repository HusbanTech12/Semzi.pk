import { Suspense } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ScrollSection from "@/components/ScrollSection";
import TrustBar from "@/components/TrustBar";
import ShopByCategory from "@/components/ShopByCategory";
import FeaturedProducts from "@/components/store/home/FeaturedProducts";
import FeaturedProductsFallback from "@/components/store/home/FeaturedProductsFallback";
import BundleOfferBanner from "@/components/BundleOfferBanner";
import SeasonalCampaignBanner from "@/components/SeasonalCampaignBanner";
import BrandStory from "@/components/BrandStory";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import InstagramFeed from "@/components/InstagramFeed";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Header />
      <main className="home-landing">
        <Hero />

        <ScrollSection intensity="subtle">
          <TrustBar />
        </ScrollSection>

        <ScrollSection intensity="normal">
          <Suspense fallback={<FeaturedProductsFallback />}>
            <FeaturedProducts />
          </Suspense>
        </ScrollSection>

        <ScrollSection intensity="normal">
          <ShopByCategory />
        </ScrollSection>

        <ScrollSection intensity="strong">
          <BundleOfferBanner />
        </ScrollSection>

        <ScrollSection intensity="subtle">
          <SeasonalCampaignBanner />
        </ScrollSection>

        <ScrollSection intensity="normal">
          <BrandStory />
        </ScrollSection>

        <ScrollSection intensity="subtle">
          <Testimonials />
        </ScrollSection>

        <ScrollSection intensity="normal">
          <CTA />
        </ScrollSection>

        <ScrollSection intensity="subtle">
          <InstagramFeed />
        </ScrollSection>

        <ScrollSection intensity="subtle">
          <Features />
        </ScrollSection>
      </main>
      <Footer />
    </>
  );
}
