import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BreadcrumbJsonLd } from "@/src/components/json-ld";
import { BlogsPage } from "@/src/features/blogs/components/blogs-page";
import { createPageMetadata, getLocalizedUrl } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BlogsPage.metadata" });

  return createPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/blogs",
    locale,
    image: "/Blogs/blogs-hero.webp",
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
          { name: tNav("blogs"), url: getLocalizedUrl("/blogs", locale) },
        ]}
      />
      <BlogsPage />
    </>
  );
}
