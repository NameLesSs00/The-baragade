"use client";

import { Camera } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

import { Link } from "@/src/i18n/navigation";
import { useGalleryImagesQuery } from "@/src/features/gallery/api/get-gallery-images";
import { GalleryGrid } from "@/src/features/gallery/components/gallery-grid";
import { GalleryHero } from "@/src/features/gallery/components/gallery-hero";

function GallerySkeleton() {
  return (
    <div className="mb-16">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[4/3] animate-pulse rounded-[22px] border border-[#dfe9e6] bg-[#dfe9e6]"
          />
        ))}
      </div>
    </div>
  );
}

export function GallerySection() {
  const { data: images, isLoading, isError } = useGalleryImagesQuery();
  const t = useTranslations("GalleryPage");
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#fdfcf9]">
      <GalleryHero />

      <main className="mx-auto w-full max-w-[1392px] px-[18px] py-8 sm:px-[30px] sm:py-12 lg:px-12 lg:py-16">
        {/* Breadcrumb Navigation */}
        <motion.nav
          aria-label={t("breadcrumb.ariaLabel")}
          className="mb-8 sm:mb-12 flex items-center justify-center text-xs sm:text-sm font-medium text-[#607476]"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <Link href="/" className="transition-colors hover:text-[#075c61]">
            {t("breadcrumb.home")}
          </Link>
          <span className="mx-2 text-[#aabeba]">/</span>
          <span className="font-semibold text-[#075c61]">
            {t("breadcrumb.gallery")}
          </span>
        </motion.nav>

        {isLoading && (
          <div role="status" aria-label={t("states.loading")}>
            <GallerySkeleton />
          </div>
        )}

        {isError && (
          <div className="rounded-[22px] border border-red-100 bg-white p-12 text-center shadow-xs">
            <p className="text-base font-bold text-red-600">{t("states.error")}</p>
          </div>
        )}

        {images && images.length > 0 && <GalleryGrid images={images} />}

        {images && images.length === 0 && !isLoading && !isError && (
          <div className="mx-auto flex max-w-[540px] flex-col items-center rounded-[22px] border border-[#dfe9e6] bg-white px-6 py-14 text-center shadow-[0_12px_36px_rgba(6,62,66,0.05)]">
            <span className="mb-4 grid size-14 place-items-center rounded-full bg-[#f0f6f3] text-[#075c61]">
              <Camera size={26} strokeWidth={1.9} />
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#123739]">
              {t("states.empty")}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#607476]">
              {t("states.emptyDescription")}
            </p>
            <Link
              href="/trips"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#075c61] px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#08484d] hover:-translate-y-px"
            >
              <span>{t("states.exploreTours")}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
