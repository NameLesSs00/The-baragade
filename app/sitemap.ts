import type { MetadataRoute } from "next";

import { getApiUrl } from "@/src/shared/config/api";
import {
  generateTripSlug,
  generateSlug,
} from "@/src/features/tours/utils/slugify";
import { locales } from "@/src/i18n/locales";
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

async function fetchPaginatedItems(endpoint: string): Promise<SitemapItem[]> {
  const items: SitemapItem[] = [];
  const pageSize = 100;

  for (let pageNumber = 1; pageNumber <= 20; pageNumber += 1) {
    try {
      const separator = endpoint.includes("?") ? "&" : "?";
      const res = await fetch(
        getApiUrl(`${endpoint}${separator}PageNumber=${pageNumber}&PageSize=${pageSize}`),
        { next: { revalidate: 3600 } },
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

  const [trips, blogs] = await Promise.all([
    fetchPaginatedItems("/api/Trips"),
    fetchPaginatedItems("/api/Blogs"),
  ]);

  const tripRoutes = trips.flatMap((trip) => {
    if (!trip.id || !trip.name) return [];
    const lastModSource = trip.updatedAt ?? trip.createdAt;
    return buildLocalizedEntries(
      `/trips/${generateTripSlug(trip.id, trip.name)}`,
      {
        lastModified: lastModSource ? new Date(lastModSource) : new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      },
    );
  });

  const blogRoutes = blogs.flatMap((blog) => {
    if (!blog.id || !blog.title) return [];
    const lastModSource = blog.updatedAt ?? blog.createdAt;
    return buildLocalizedEntries(`/blogs/${generateSlug(blog.id, blog.title)}`, {
      lastModified: lastModSource ? new Date(lastModSource) : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  return [...staticRoutes, ...tripRoutes, ...blogRoutes];
}

