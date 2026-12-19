import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BreadcrumbJsonLd } from "@/src/components/json-ld";
import { TripsPage } from "@/src/features/tours/components/trips-page";
import { createPageMetadata, getLocalizedUrl } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "TripsPage.metadata" });

  return createPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/trips",
    locale,
    image: "/Trips/trips-hero.webp",
  });
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  const tNav = await getTranslations({ locale, namespace: "Navigation" });

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: tNav("home"), url: getLocalizedUrl("/", locale) },
          { name: tNav("trips"), url: getLocalizedUrl("/trips", locale) },
        ]}
      />
      <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-[#F36F21] border-t-transparent" /></div>}>
        <TripsPage />
      </Suspense>
    </>
  );
}
