import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { DestinationsPage } from "@/src/features/destinations/components/destinations-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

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

export default function Page() {
  return <DestinationsPage />;
}
