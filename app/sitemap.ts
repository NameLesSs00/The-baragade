import type { MetadataRoute } from "next";

import { getApiUrl, getLanguageHeaders } from "@/src/shared/config/api";
import {
  generateTripSlug,
  generateSlug,
} from "@/src/features/tours/utils/slugify";
import { defaultLocale, locales, type AppLocale } from "@/src/i18n/locales";
import {
  getLanguageAlternates,
  getLocalizedUrl,
} from "@/src/shared/seo/metadata";

type SitemapItem = {
  id: number;
  name?: string;
  title?: string;
  updatedAt?: string;
  createdAt?: string;
};

async function fetchPaginatedItems(
  endpoint: string,
  locale: AppLocale,
): Promise<SitemapItem[]> {
  const items: SitemapItem[] = [];
  const pageSize = 100;

  for (let pageNumber = 1; pageNumber <= 20; pageNumber += 1) {
    try {
      const separator = endpoint.includes("?") ? "&" : "?";
      const res = await fetch(
        getApiUrl(`${endpoint}${separator}PageNumber=${pageNumber}&PageSize=${pageSize}`),
        {
          headers: {
            Accept: "application/json",
            ...getLanguageHeaders(locale),
          },
          next: { revalidate: 3600 },
        },
      );

      if (!res.ok) break;

      const json = await res.json();
      const pageItems = Array.isArray(json?.data) ? (json.data as SitemapItem[]) : [];
      items.push(...pageItems);

      if (pageItems.length < pageSize) {
        break;
      }
    } catch {
      break;
    }
  }

  return items;
}

function buildLocalizedEntries(
  path: string,
  options: {
    lastModified?: Date;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  },
): MetadataRoute.Sitemap {
  const languages = getLanguageAlternates(path);

  return locales.map((locale) => ({
    url: getLocalizedUrl(path, locale),
    lastModified: options.lastModified ?? new Date(),
    changeFrequency: options.changeFrequency,
    priority: options.priority,
    alternates: {
      languages,
    },
  }));
}

function buildLocaleSpecificEntries(
  pathsByLocale: Partial<Record<AppLocale, string>>,
  options: {
    lastModified?: Date;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  },
): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    const path = pathsByLocale[locale];
    if (path) {
      languages[locale] = getLocalizedUrl(path, locale);
    }
  }
  const defaultPath = pathsByLocale[defaultLocale] ?? Object.values(pathsByLocale)[0];
  if (defaultPath) {
    languages["x-default"] = getLocalizedUrl(defaultPath, defaultLocale);
  }

  return locales.flatMap((locale) => {
    const path = pathsByLocale[locale];
    if (!path) return [];
    return [
      {
        url: getLocalizedUrl(path, locale),
        lastModified: options.lastModified ?? new Date(),
        changeFrequency: options.changeFrequency,
        priority: options.priority,
        alternates: {
          languages,
        },
      },
    ];
  });
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "daily", priority: 1.0 },
    { path: "/trips", changeFrequency: "daily", priority: 0.9 },
    { path: "/experiences", changeFrequency: "weekly", priority: 0.8 },
    { path: "/blogs", changeFrequency: "daily", priority: 0.8 },
    { path: "/gallery", changeFrequency: "weekly", priority: 0.7 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact-us", changeFrequency: "monthly", priority: 0.7 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.6 },
  ];

  const staticRoutes = staticPaths.flatMap((entry) =>
    buildLocalizedEntries(entry.path, {
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    }),
  );

  const [tripsByLocale, blogsByLocale] = await Promise.all([
    Promise.all(
      locales.map(async (locale) => [
        locale,
        await fetchPaginatedItems("/api/Trips", locale),
      ] as const),
    ),
    Promise.all(
      locales.map(async (locale) => [
        locale,
        await fetchPaginatedItems("/api/Blogs", locale),
      ] as const),
    ),
  ]);

  const tripMap = new Map<
    number,
    { paths: Partial<Record<AppLocale, string>>; lastModified?: Date }
  >();
  for (const [locale, items] of tripsByLocale) {
    for (const trip of items) {
      if (!trip.id || !trip.name) continue;
      const entry = tripMap.get(trip.id) ?? { paths: {} };
      entry.paths[locale] = `/trips/${encodeURIComponent(
        generateTripSlug(trip.id, trip.name),
      )}`;
      const lastModSource = trip.updatedAt ?? trip.createdAt;
      if (lastModSource && !entry.lastModified) {
        entry.lastModified = new Date(lastModSource);
      }
      tripMap.set(trip.id, entry);
    }
  }

  const tripRoutes: MetadataRoute.Sitemap = [];
  for (const entry of tripMap.values()) {
    tripRoutes.push(
      ...buildLocaleSpecificEntries(entry.paths, {
        lastModified: entry.lastModified,
        changeFrequency: "weekly",
        priority: 0.9,
      }),
    );
  }

  const blogMap = new Map<
    number,
    { paths: Partial<Record<AppLocale, string>>; lastModified?: Date }
  >();
  for (const [locale, items] of blogsByLocale) {
    for (const blog of items) {
      if (!blog.id || !blog.title) continue;
      const entry = blogMap.get(blog.id) ?? { paths: {} };
      entry.paths[locale] = `/blogs/${encodeURIComponent(
        generateSlug(blog.id, blog.title),
      )}`;
      const lastModSource = blog.updatedAt ?? blog.createdAt;
      if (lastModSource && !entry.lastModified) {
        entry.lastModified = new Date(lastModSource);
      }
      blogMap.set(blog.id, entry);
    }
  }

  const blogRoutes: MetadataRoute.Sitemap = [];
  for (const entry of blogMap.values()) {
    blogRoutes.push(
      ...buildLocaleSpecificEntries(entry.paths, {
        lastModified: entry.lastModified,
        changeFrequency: "weekly",
        priority: 0.8,
      }),
    );
  }

  return [...staticRoutes, ...tripRoutes, ...blogRoutes];
}

