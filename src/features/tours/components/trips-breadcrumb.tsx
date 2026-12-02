"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import type { AppLocale } from "@/src/i18n/locales";

export function TripsBreadcrumb() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("TripsPage.breadcrumb");
  
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-8 sm:mb-12 flex items-center justify-center text-xs sm:text-sm font-medium text-[#607476]"
    >
      <Link
        href="/"
        className="transition-colors hover:text-[#075c61]"
      >
        {t("home")}
      </Link>
      <span className="mx-2 text-[#aabeba]">/</span>
      <span className="font-semibold text-[#075c61]">{t("explore")}</span>
    </nav>
  );
}
