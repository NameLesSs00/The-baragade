import type { Metadata } from "next";

import {
  defaultLocale,
  isAppLocale,
  locales,
  type AppLocale,
} from "@/src/i18n/locales";
import { getImageUrl } from "@/src/shared/config/api";
import { SITE } from "@/src/shared/config/site-config";

export const DEFAULT_BRAND_NAME = "Zabargad";

export const DEFAULT_SEO_KEYWORDS = [
  "Zabargad",
  "Zabargad Hurghada",
  "Zabargad Tours",
  "Hurghada tours",
  "Hurghada excursions",
  "Red Sea boat trips",
  "desert safari Hurghada",
  "Orange Bay Hurghada",
  "Mahmya Island tour",
  "snorkeling Hurghada",
  "scuba diving Red Sea",
  "Luxor day trip from Hurghada",
  "Cairo tour from Hurghada",
  "Egypt excursions",
];

const OG_LOCALE_BY_APP_LOCALE: Record<AppLocale, string> = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
};

export function resolveOgImageUrl(image?: string | null) {
  if (!image) {
    return new URL("/Hero/orangebay.webp", SITE.url).toString();
  }

  if (/^https?:\/\//i.test(image)) {
    return image;
  }

  if (image.startsWith("/")) {
    return new URL(image, SITE.url).toString();
  }

  return getImageUrl(image);
}

export function getLocalizedPath(path: string, locale: string = defaultLocale) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const validLocale = isAppLocale(locale) ? locale : defaultLocale;

  if (validLocale === defaultLocale) {
    return normalizedPath;
  }

  return normalizedPath === "/"
    ? `/${validLocale}`
    : `/${validLocale}${normalizedPath}`;
}

export function getLocalizedUrl(path: string, locale: string = defaultLocale) {
  return new URL(getLocalizedPath(path, locale), SITE.url).toString();
}

export function getLanguageAlternates(path: string) {
  const languages: Record<string, string> = {};

  for (const locale of locales) {
    languages[locale] = getLocalizedUrl(path, locale);
  }

  languages["x-default"] = getLocalizedUrl(path, defaultLocale);
  return languages;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  locale?: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  brandName?: string;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  locale = defaultLocale,
  image = "/Hero/orangebay.webp",
  imageAlt = title,
  keywords,
  brandName = DEFAULT_BRAND_NAME,
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetadataOptions): Metadata {
  const validLocale = isAppLocale(locale) ? locale : defaultLocale;
  const canonicalUrl = getLocalizedUrl(path, validLocale);
  const ogLocale = OG_LOCALE_BY_APP_LOCALE[validLocale];
  const alternateLocale = locales
    .filter((item) => item !== validLocale)
    .map((item) => OG_LOCALE_BY_APP_LOCALE[item]);
  const resolvedImage = resolveOgImageUrl(image);

  return {
    title,
    description,
    keywords: keywords ?? DEFAULT_SEO_KEYWORDS,
    authors: [{ name: brandName }],
    creator: brandName,
    publisher: brandName,
    alternates: {
      canonical: canonicalUrl,
      ...(noIndex ? {} : { languages: getLanguageAlternates(path) }),
    },
    openGraph: {
      type,
      siteName: brandName,
      locale: ogLocale,
      alternateLocale,
      url: canonicalUrl,
      title,
      description,
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedImage],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
