"use client";

import { useTranslations } from "next-intl";

import { useTripTypesQuery } from "@/src/features/categories/api/get-trip-types";
import { CategoryCard } from "@/src/features/categories/components/category-card";

export function CategoriesSection() {
  const { data: tripTypes, isLoading, error } = useTripTypesQuery();
  const t = useTranslations("Categories");

  if (isLoading) {
    return (
      <section
        id="experiences"
        className="bg-[#fdfcf9] py-[64px] sm:py-[76px] lg:py-[112px]"
      >
        <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12">
          <div className="mb-[28px] lg:mb-[42px] max-w-[580px]">
            <div className="h-3.5 w-36 animate-pulse rounded bg-[#dfe9e6]" />
            <div className="mt-4 h-11 w-full animate-pulse rounded-xl bg-[#dfe9e6]" />
            <div className="mt-4 h-5 w-4/5 animate-pulse rounded bg-[#dfe9e6]" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-[22px] lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-[215px] sm:h-[270px] lg:h-[330px] animate-pulse rounded-[15px] sm:rounded-[22px] bg-[#dfe9e6]"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || !tripTypes || tripTypes.length === 0) {
    return null;
  }

  return (
    <section
      id="experiences"
      className="bg-[#fdfcf9] py-[64px] sm:py-[76px] lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12">
        {/* Heading Block */}
        <div className="mb-[28px] lg:mb-[42px] flex flex-col items-start justify-between gap-[15px] lg:flex-row lg:items-end lg:gap-[30px]">
          <div>
            <div className="mb-[15px] flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#075c61]">
              <span className="h-0.5 w-[17px] rounded-lg bg-[#efa153]" />
              <span>{t("subtitle")}</span>
            </div>

            <h2 className="font-heading text-[clamp(32px,3.7vw,54px)] font-extrabold leading-[1.16] tracking-[-0.06em] text-[#123739]">
              {t("title")}
            </h2>

            <p className="mt-[15px] max-w-[580px] text-[17px] leading-[1.6] text-[#607476]">
              {t("description")}
            </p>
          </div>

          {/* Route Sketch SVG */}
          <svg
            className="hidden md:block ml-auto h-[85px] w-[210px] shrink-0 text-[#0d7778] opacity-55 pointer-events-none"
            viewBox="0 0 220 85"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 68C50 81 81 57 63 39S33 53 53 65s66-3 120-35"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="3 7"
            />
            <path
              d="m175 31 28-20-7 30-9-9-12-1zm12 1 16-21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* 4-Column Category Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-[22px] lg:grid-cols-4">
          {tripTypes.slice(0, 4).map((tripType) => (
            <CategoryCard
              key={tripType.id}
              tripType={tripType}
              subtitle={t("exploreTrips")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
