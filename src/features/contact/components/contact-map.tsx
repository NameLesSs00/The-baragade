"use client";

import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getHttpUrl,
  getSiteSetting,
} from "@/src/shared/config/site-settings";

const mapVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function ContactMap() {
  const t = useTranslations("ContactPage.map");
  const shouldReduceMotion = useReducedMotion();
  const settings = useSiteSettings();
  const address = getSiteSetting(settings, "site.contact.address.full");
  const mapsUrl = getHttpUrl(
    getSiteSetting(settings, "site.contact.mapsUrl"),
  );
  const brandName = getSiteSetting(settings, "site.brand.name");

  if (!address || !mapsUrl) {
    return null;
  }

  return (
    <motion.div
      variants={mapVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "show"}
      viewport={{ once: true, margin: "-60px" }}
      className="relative overflow-hidden rounded-[22px] border border-[#e1e9e5] bg-white shadow-[0_8px_24px_rgba(18,55,57,0.05)]"
    >
      <iframe
        id="contact-map"
        title={t("title")}
        src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
        width="100%"
        height="300"
        style={{ border: 0, display: "block" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      {/* Floating Location Pill */}
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-white/80 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur-md"
      >
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#075c61] text-white">
          <MapPin size={12} />
        </span>
        <span className="truncate text-xs font-bold text-[#123739]">
          {brandName ? `${brandName} · ` : ""}{address}
        </span>
      </a>
    </motion.div>
  );
}
