"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import type { AppLocale } from "@/src/i18n/locales";

import { BlogsGrid } from "./blogs-grid";
import { BlogsHero } from "./blogs-hero";

export function BlogsPage() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("BlogsPage");
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#fdfcf9]">
      <BlogsHero />

      <main className="mx-auto w-full max-w-[1392px] px-[18px] py-8 sm:px-[30px] sm:py-12 lg:px-12 lg:py-16">
        {/* Breadcrumb Navigation */}
        <motion.nav
          aria-label="Breadcrumb"
          className="mb-8 sm:mb-12 flex items-center justify-center text-xs sm:text-sm font-medium text-[#607476]"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <Link
            href="/"
            className="transition-colors hover:text-[#075c61]"
          >
            {t("breadcrumb.home")}
          </Link>
          <span className="mx-2 text-[#aabeba]">/</span>
          <span className="font-semibold text-[#075c61]">{t("breadcrumb.blogs")}</span>
        </motion.nav>

        {/* Blog Cards Grid */}
        <BlogsGrid />
      </main>
    </div>
  );
}
