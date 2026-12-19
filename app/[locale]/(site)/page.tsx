import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { CategoriesSection } from "@/src/features/categories/components/categories-section";
import { FaqSection } from "@/src/features/faq/components/faq-section";
import {
  HeroSection,
  type PublicHeroImage,
} from "@/src/features/hero/components/hero-section";
import { ToursSection } from "@/src/features/tours/components/tours-section";
import { BlogsSection } from "@/src/features/blogs/components/blogs-section";
import { HomeGallerySection } from "@/src/features/gallery/components/home-gallery-section";
import { CtaSection } from "@/src/features/cta/components/cta-section";
import { HomeReviewsSection } from "@/src/features/tours/components/home-reviews-section";
import { getApiUrl, getLanguageHeaders } from "@/src/shared/config/api";
import { createPageMetadata } from "@/src/shared/seo/metadata";
import { RevealOnView } from "@/src/components/reveal-on-view";
import { WebSiteJsonLd } from "@/src/components/json-ld";

async function getInitialHeroSlides(locale: string): Promise<PublicHeroImage[]> {
  try {
    const response = await fetch(
      getApiUrl("/api/HeroImage/GetAll?PageNumber=1&PageSize=20"),
      {
        headers: {
          Accept: "application/json, text/plain, */*",
          ...getLanguageHeaders(locale),
        },
        next: { revalidate: 300 },
      },
    );
    if (!response.ok) return [];
    const body = (await response.json()) as {
      success?: boolean;
      data?: PublicHeroImage[];
    };
    if (!body?.success || !Array.isArray(body.data)) return [];
    return [...body.data].sort((a, b) => a.displayOrder - b.displayOrder);
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Hero" });

  const title =
    locale === "en"
      ? "Hurghada Tours, Desert Safaris & Red Sea Trips"
      : `${t("titlePart1")} ${t("titlePart2")} ${t("titleHighlight")}`;

  return createPageMetadata({
    title,
    description: t("description"),
    path: "/",
    locale,
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const initialHeroSlides = await getInitialHeroSlides(locale);

  return (
    <>
      <WebSiteJsonLd locale={locale} />
      <HeroSection initialSlides={initialHeroSlides} />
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
