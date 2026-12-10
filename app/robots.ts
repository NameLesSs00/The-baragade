import type { MetadataRoute } from "next";

import { locales } from "@/src/i18n/locales";
import { SITE } from "@/src/shared/config/site-config";
import { getLocalizedPath } from "@/src/shared/seo/metadata";

export default function robots(): MetadataRoute.Robots {
  const privatePaths = ["/cart", "/checkout", "/saved-trips"];
  const localizedDisallows = locales.flatMap((locale) =>
    privatePaths.map((path) => getLocalizedPath(path, locale)),
  );

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", ...localizedDisallows],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
