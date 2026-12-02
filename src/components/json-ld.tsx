import { SITE } from "@/src/shared/config/site-config";

export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE.url}/#travelagency`,
    name: SITE.brand.name,
    alternateName: `${SITE.brand.name} - ${SITE.brand.tagline}`,
    description:
      "Tours and excursions from Hurghada, including desert safaris, Red Sea island trips, diving, and cultural tours.",
    url: SITE.url,
    image: new URL("/Hero/orangebay.webp", SITE.url).toString(),
    areaServed: [
      { "@type": "City", name: "Hurghada" },
      { "@type": "City", name: "El Gouna" },
      { "@type": "City", name: "Makadi Bay" },
      { "@type": "City", name: "Sahl Hasheesh" },
      { "@type": "City", name: "Soma Bay" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function TouristTripJsonLd({
  name,
  description,
  price,
  currency = "EUR",
  imageUrl,
  url,
}: {
  name: string;
  description: string;
  price?: number;
  currency?: string;
  imageUrl?: string;
  url: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name,
    description: description.replace(/<[^>]+>/g, "").slice(0, 250),
    url,
    image: imageUrl,
    provider: {
      "@type": "TravelAgency",
      name: SITE.brand.name,
      url: SITE.url,
    },
    offers: price
      ? {
          "@type": "Offer",
          price: price.toString(),
          priceCurrency: currency,
          availability: "https://schema.org/InStock",
          url,
        }
      : undefined,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
