import { CategoriesSection } from "@/src/features/categories/components/categories-section";
import { FaqSection } from "@/src/features/faq/components/faq-section";
import { HeroSection } from "@/src/features/hero/components/hero-section";
import { ToursSection } from "@/src/features/tours/components/tours-section";
import { BlogsSection } from "@/src/features/blogs/components/blogs-section";
import { HomeGallerySection } from "@/src/features/gallery/components/home-gallery-section";
import { CtaSection } from "@/src/features/cta/components/cta-section";
import { HomeReviewsSection } from "@/src/features/tours/components/home-reviews-section";
import { createPageMetadata } from "@/src/shared/seo/metadata";
import { RevealOnView } from "@/src/components/reveal-on-view";

export const metadata = createPageMetadata({
  title: "Hurghada Tours, Desert Safaris & Red Sea Trips",
  description:
    "Book desert safaris, Red Sea island trips, snorkeling, diving, and excursions from Hurghada with Zabargad, a local Egypt tour operator.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <RevealOnView>
        <CategoriesSection />
      </RevealOnView>
      <RevealOnView>
        <ToursSection />
      </RevealOnView>
      <RevealOnView>
        <HomeGallerySection />
      </RevealOnView>
      <RevealOnView>
        <BlogsSection />
      </RevealOnView>
      <RevealOnView>
        <FaqSection />
      </RevealOnView>
      <RevealOnView>
        <HomeReviewsSection />
      </RevealOnView>
      <RevealOnView>
        <CtaSection />
      </RevealOnView>
    </>
  );
}
