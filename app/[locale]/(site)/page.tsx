import type { Metadata } from "next";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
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
import { normalizeTrip } from "@/src/features/tours/utils/normalize-trip";
import type { Trip } from "@/src/features/tours/types/trip";
import type { TripType } from "@/src/features/categories/types/trip-type";
import { getApiUrl, getImageUrl, getLanguageHeaders } from "@/src/shared/config/api";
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

async function getInitialTripTypes(locale: string): Promise<TripType[]> {
  try {
    const response = await fetch(getApiUrl("/api/TripTypes"), {
      headers: getLanguageHeaders(locale),
      next: { revalidate: 300 },
    });
    if (!response.ok) return [];
    const json = await response.json();
    if (!json?.success || !Array.isArray(json.data)) return [];
    return json.data.map((tt: TripType) => ({
      ...tt,
      imageUrl: getImageUrl(tt.imageUrl),
    }));
  } catch {
    return [];
  }
}

async function getInitialHomeTrips(locale: string): Promise<Trip[]> {
  try {
    const response = await fetch(getApiUrl("/api/Trips?PageSize=6&PageNumber=1"), {
      headers: getLanguageHeaders(locale),
      next: { revalidate: 300 },
    });
    if (!response.ok) return [];
    const json = await response.json();
    if (!json?.success || !Array.isArray(json.data)) return [];
    return json.data.map(normalizeTrip);
  } catch {
    return [];
  }
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const queryClient = new QueryClient();

  const [initialHeroSlides] = await Promise.all([
    getInitialHeroSlides(locale),
    queryClient.prefetchQuery({
      queryKey: ["tripTypes", locale],
      queryFn: () => getInitialTripTypes(locale),
    }),
    queryClient.prefetchQuery({
      queryKey: [
        "trips",
        locale,
        undefined,
        6,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
      ],
      queryFn: () => getInitialHomeTrips(locale),
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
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
    </HydrationBoundary>
  );
}
