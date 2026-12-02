"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

export function ContactBreadcrumb() {
  const t = useTranslations("ContactPage.breadcrumb");

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-8 flex items-center justify-center gap-2 text-sm font-medium text-[#607476] sm:mb-12"
    >
      <Link
        href="/"
        className="transition-colors hover:text-[#075c61]"
      >
        {t("home")}
      </Link>
      <span aria-hidden="true" className="text-[#aabeba]">/</span>
      <span aria-current="page" className="font-semibold text-[#075c61]">{t("contact")}</span>
    </nav>
  );
}
