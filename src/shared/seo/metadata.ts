import type { Metadata } from "next";

import {
  defaultLocale,
  isAppLocale,
  locales,
  type AppLocale,
} from "@/src/i18n/locales";
import { SITE } from "@/src/shared/config/site-config";

const OG_LOCALE_BY_APP_LOCALE: Record<AppLocale, string> = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
};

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

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      ...(noIndex ? {} : { languages: getLanguageAlternates(path) }),
    },
    openGraph: {
      type,
      locale: ogLocale,
      alternateLocale,
      url: canonicalUrl,
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
