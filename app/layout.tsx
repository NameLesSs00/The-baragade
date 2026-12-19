import type { Metadata } from "next";
import localFont from "next/font/local";
import { getLocale } from "next-intl/server";
import "./globals.css";

import { Providers } from "./providers";
import { ScrollToTop } from "@/src/components/scroll-to-top";
import { defaultLocale } from "@/src/i18n/locales";
import { SITE } from "@/src/shared/config/site-config";
import {
  DEFAULT_BRAND_NAME,
  DEFAULT_SEO_KEYWORDS,
  resolveOgImageUrl,
} from "@/src/shared/seo/metadata";

const dmSans = localFont({
  src: [
    {
      path: "./fonts/dm-sans-latin-wght-normal.woff2",
      weight: "100 1000",
      style: "normal",
    },
    {
      path: "./fonts/dm-sans-latin-ext-wght-normal.woff2",
      weight: "100 1000",
      style: "normal",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const manrope = localFont({
  src: [
    {
      path: "./fonts/manrope-latin-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "./fonts/manrope-latin-ext-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const defaultOgImage = resolveOgImageUrl("/Hero/orangebay.webp");

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: DEFAULT_BRAND_NAME,
  title: {
    default: `${DEFAULT_BRAND_NAME} | Hurghada Tours, Desert Safaris & Red Sea Excursions`,
    template: `%s | ${DEFAULT_BRAND_NAME}`,
  },
  description:
    "Book desert safaris, Red Sea island trips, snorkeling, diving, and day tours from Hurghada to Luxor & Cairo with Zabargad, your local Egypt tour operator.",
  keywords: DEFAULT_SEO_KEYWORDS,
  authors: [{ name: DEFAULT_BRAND_NAME }],
  creator: DEFAULT_BRAND_NAME,
  publisher: DEFAULT_BRAND_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: DEFAULT_BRAND_NAME,
    url: SITE.url,
    locale: "en_US",
    title: `${DEFAULT_BRAND_NAME} | Hurghada Tours, Desert Safaris & Red Sea Excursions`,
    description:
      "Book desert safaris, Red Sea island trips, snorkeling, diving, and day tours from Hurghada to Luxor & Cairo with Zabargad.",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${DEFAULT_BRAND_NAME} — Red Sea island excursion from Hurghada`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${DEFAULT_BRAND_NAME} | Hurghada Tours, Desert Safaris & Red Sea Excursions`,
    description:
      "Book desert safaris, Red Sea island trips, snorkeling, diving, and day tours from Hurghada with Zabargad.",
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let locale: string = defaultLocale;
  try {
    locale = await getLocale();
  } catch {
    locale = defaultLocale;
  }

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${dmSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ScrollToTop />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
