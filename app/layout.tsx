import type { Metadata } from "next";
import localFont from "next/font/local";
import { getLocale } from "next-intl/server";
import "./globals.css";

import { Providers } from "./providers";
import { ScrollToTop } from "@/src/components/scroll-to-top";
import { defaultLocale } from "@/src/i18n/locales";
import { SITE } from "@/src/shared/config/site-config";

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

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Hurghada Tours & Red Sea Excursions",
    template: "%s",
  },
  description:
    "Book desert safaris, Red Sea island trips, snorkeling, diving, and excursions from Hurghada with a local Egypt tour operator.",
  keywords: [
    "Hurghada tours",
    "Hurghada excursions",
    "desert safari Hurghada",
    "Red Sea boat trips",
    "Orange Bay tours",
    "Egypt day trips",
  ],
  openGraph: {
    type: "website",
    url: SITE.url,
    locale: "en_US",
    images: [
      {
        url: "/Hero/orangebay.webp",
        alt: "Red Sea island excursion from Hurghada",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Hero/orangebay.webp"],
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
      className={`${dmSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ScrollToTop />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
