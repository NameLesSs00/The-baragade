import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

import { Providers } from "./providers";
import { ScrollToTop } from "@/src/components/scroll-to-top";
import { SITE } from "@/src/shared/config/site-config";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Hurghada Tours & Red Sea Excursions",
    template: `%s | ${SITE.brand.name}`,
  },
  description:
    "Book desert safaris, Red Sea island trips, snorkeling, diving, and excursions from Hurghada with Zabargad, a local Egypt tour operator.",
  keywords: [
    "Hurghada tours",
    "Hurghada excursions",
    "desert safari Hurghada",
    "Red Sea boat trips",
    "Orange Bay tours",
    "Egypt day trips",
    "Zabargad",
  ],
  authors: [{ name: SITE.brand.name }],
  creator: SITE.brand.name,
  publisher: SITE.brand.name,
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.brand.name,
    locale: "en_US",
    images: [
      {
        url: "/Hero/orangebay.webp",
        alt: "Red Sea island excursion from Hurghada with Zabargad",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ScrollToTop />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
