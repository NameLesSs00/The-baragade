import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { BreadcrumbJsonLd } from "@/src/components/json-ld";
import { DestinationsPage } from "@/src/features/destinations/components/destinations-page";
import { createPageMetadata, getLocalizedUrl } from "@/src/shared/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "DestinationsPage.hero" });

  return createPageMetadata({
    title: t("title"),
    description: t("subtitle"),
    path: "/experiences",
    locale,
    image: "/Distinations/experiences-hero.webp",
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const tNav = await getTranslations({ locale, namespace: "Navigation" });

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: tNav("home"), url: getLocalizedUrl("/", locale) },
          { name: tNav("destinations"), url: getLocalizedUrl("/experiences", locale) },
        ]}
      />
      <DestinationsPage />
    </>
  );
}
