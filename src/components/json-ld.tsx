import { SITE } from "@/src/shared/config/site-config";
import {
  getSiteSetting,
  getSiteSocialLinks,
  type SiteSettings,
} from "@/src/shared/config/site-settings";
import { loadPublicSiteSettings } from "@/src/shared/api/get-public-site-settings";
import { getLocalizedUrl } from "@/src/shared/seo/metadata";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function stripHtml(value: string) {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export function LocalBusinessJsonLd({
  settings,
}: {
  settings: SiteSettings | null;
}) {
  const name = getSiteSetting(settings, "site.brand.name");

  if (!name) {
    return null;
  }

  const tagline = getSiteSetting(settings, "site.brand.tagline");
  const streetAddress = getSiteSetting(
    settings,
    "site.contact.address.street",
  );
  const city = getSiteSetting(settings, "site.contact.address.city");
  const region = getSiteSetting(settings, "site.contact.address.region");
  const country = getSiteSetting(settings, "site.contact.address.country");
  const countryCode = getSiteSetting(
    settings,
    "site.contact.address.countryCode",
  );
  const latitudeValue = getSiteSetting(
    settings,
    "site.contact.geo.latitude",
  );
  const longitudeValue = getSiteSetting(
    settings,
    "site.contact.geo.longitude",
  );
  const latitude = latitudeValue ? Number(latitudeValue) : Number.NaN;
  const longitude = longitudeValue ? Number(longitudeValue) : Number.NaN;
  const hasCoordinates =
    Number.isFinite(latitude) && Number.isFinite(longitude);
  const telephone = getSiteSetting(
    settings,
    "site.contact.phones.primary",
  );
  const email = getSiteSetting(settings, "site.contact.emails.primary");
  const socialLinks = getSiteSocialLinks(settings)
    .filter((link) => link.name !== "WhatsApp")
    .map((link) => link.href);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE.url}/#travelagency`,
    name,
    ...(tagline ? { alternateName: `${name} - ${tagline}` } : {}),
    description:
      "Tours and excursions from Hurghada, including desert safaris, Red Sea island trips, diving, and cultural tours.",
    url: SITE.url,
    logo: new URL("/icon.png", SITE.url).toString(),
    image: new URL("/Hero/orangebay.webp", SITE.url).toString(),
    priceRange: "$$",
    ...(socialLinks.length > 0 ? { sameAs: socialLinks } : {}),
    ...(telephone ? { telephone } : {}),
    ...(email ? { email } : {}),
    ...(streetAddress || city || region || country
      ? {
          address: {
            "@type": "PostalAddress",
            ...(streetAddress ? { streetAddress } : {}),
            ...(city ? { addressLocality: city } : {}),
            ...(region ? { addressRegion: region } : {}),
            ...(country ? { addressCountry: countryCode ?? country } : {}),
          },
        }
      : {}),
    ...(hasCoordinates
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude,
            longitude,
          },
        }
      : {}),
    areaServed: [
      { "@type": "City", name: "Hurghada" },
      { "@type": "City", name: "El Gouna" },
      { "@type": "City", name: "Makadi Bay" },
      { "@type": "City", name: "Sahl Hasheesh" },
      { "@type": "City", name: "Soma Bay" },
    ],
  };

  return <JsonLdScript data={jsonLd} />;
}

export async function WebSiteJsonLd({ locale }: { locale: string }) {
  const result = await loadPublicSiteSettings();
  const brandName =
    result.status === "available"
      ? getSiteSetting(result.settings, "site.brand.name")
      : null;

  const siteUrl = getLocalizedUrl("/", locale);
  const searchTarget = `${getLocalizedUrl("/trips", locale)}?search={search_term_string}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: siteUrl,
    ...(brandName ? { name: brandName } : {}),
    inLanguage: locale,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: searchTarget,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return <JsonLdScript data={jsonLd} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; url: string }>;
}) {
  if (items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <JsonLdScript data={jsonLd} />;
}

export async function TouristTripJsonLd({
  name,
  description,
  price,
  currency = "EUR",
  imageUrl,
  url,
  destination,
  touristType,
  highlights,
}: {
  name: string;
  description: string;
  price?: number;
  currency?: string;
  imageUrl?: string;
  url: string;
  destination?: string;
  touristType?: string;
  highlights?: string[];
}) {
  const result = await loadPublicSiteSettings();
  const providerName =
    result.status === "available"
      ? getSiteSetting(result.settings, "site.brand.name")
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name,
    description: stripHtml(description).slice(0, 250),
    url,
    ...(imageUrl ? { image: imageUrl } : {}),
    ...(touristType ? { touristType } : {}),
    ...(destination
      ? {
          itinerary: {
            "@type": "ItemList",
            name: destination,
            ...(highlights && highlights.length > 0
              ? {
                  itemListElement: highlights.slice(0, 8).map((item, idx) => ({
                    "@type": "ListItem",
                    position: idx + 1,
                    name: item,
                  })),
                }
              : {}),
          },
        }
      : {}),
    provider: {
      "@type": "TravelAgency",
      "@id": `${SITE.url}/#travelagency`,
      ...(providerName ? { name: providerName } : {}),
      url: SITE.url,
    },
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            price: price.toString(),
            priceCurrency: currency,
            availability: "https://schema.org/InStock",
            url,
          },
        }
      : {}),
  };

  return <JsonLdScript data={jsonLd} />;
}

export async function BlogPostingJsonLd({
  headline,
  description,
  url,
  imageUrl,
  datePublished,
  authorName,
  locale,
}: {
  headline: string;
  description: string;
  url: string;
  imageUrl?: string;
  datePublished?: string;
  authorName?: string;
  locale: string;
}) {
  const result = await loadPublicSiteSettings();
  const brandName =
    result.status === "available"
      ? getSiteSetting(result.settings, "site.brand.name")
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description: stripHtml(description).slice(0, 250),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
    inLanguage: locale,
    ...(imageUrl ? { image: [imageUrl] } : {}),
    ...(datePublished ? { datePublished, dateModified: datePublished } : {}),
    author: {
      "@type": "Organization",
      name: authorName || brandName || "Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: brandName || "Hurghada Tours & Red Sea Excursions",
      url: SITE.url,
    },
  };

  return <JsonLdScript data={jsonLd} />;
}

export function FaqPageJsonLd({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  if (items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: stripHtml(item.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: stripHtml(item.answer),
      },
    })),
  };

  return <JsonLdScript data={jsonLd} />;
}
