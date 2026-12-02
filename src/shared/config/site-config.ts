import type { ComponentType, SVGProps } from "react";

import {
  FacebookIcon,
  InstagramIcon,
  TripAdvisorIcon,
  WhatsAppIcon,
} from "@/src/shared/components/icons";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface SocialLink {
  name: string;
  href: string;
  icon: IconComponent;
  hoverBg: string;
}

/**
 * Single source of truth for the WhatsApp line (placeholder until real number is provided).
 */
const WHATSAPP_NUMBER = "201000000000";

/** Build a wa.me deep link, optionally prefilling a message. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Build a tel: href from a phone number (keeps the leading "+"). */
export function telHref(phone: string): string {
  return `tel:${phone}`;
}

/** Build a mailto: href from an email address. */
export function mailtoHref(email: string): string {
  return `mailto:${email}`;
}

/**
 * Central site configuration for brand, contact details, and social links.
 * Replace placeholder contact and social values with verified business details.
 */
export const SITE = {
  url: "https://zabaragedae.com",
  brand: {
    name: "Zabargad",
    tagline: "Hurghada Tours",
    logo: "/logo.png",
    logoWhite: "/logo.png",
  },
  contact: {
    whatsapp: WHATSAPP_NUMBER,
    phones: {
      primary: "+201000000000",
      primaryDisplay: "+20 100 000 0000",
      secondary: "+201111111111",
      secondaryDisplay: "+20 111 111 1111",
    },
    emails: {
      primary: "info@zabaragedae.com",
      secondary: "bookings@zabaragedae.com",
    },
    address: {
      street: "El Kawthar",
      city: "Hurghada",
      region: "Red Sea",
      country: "Egypt",
      countryCode: "EG",
      full: "Hurghada, El Kawthar, Egypt",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hurghada%20El%20Kawthar%2C%20Egypt",
    geo: {
      latitude: 27.2579,
      longitude: 33.8116,
    },
  },
  social: [
    {
      name: "Facebook",
      href: "https://facebook.com",
      icon: FacebookIcon,
      hoverBg: "hover:bg-[#1877F2]",
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: InstagramIcon,
      hoverBg: "hover:bg-[#E4405F]",
    },
    {
      name: "TripAdvisor",
      href: "https://www.tripadvisor.com",
      icon: TripAdvisorIcon,
      hoverBg: "hover:bg-[#00AA6C]",
    },
    {
      name: "WhatsApp",
      href: whatsappUrl(),
      icon: WhatsAppIcon,
      hoverBg: "hover:bg-[#25D366]",
    },
  ] satisfies SocialLink[],
};
