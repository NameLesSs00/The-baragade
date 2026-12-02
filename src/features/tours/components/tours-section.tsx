"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { useTripTypesQuery } from "@/src/features/categories/api/get-trip-types";
import { useTripsQuery } from "@/src/features/tours/api/get-trips";
import { TourCard } from "@/src/features/tours/components/tour-card";

export function ToursSection() {
  const t = useTranslations("Tours");
  const [selectedTypeId, setSelectedTypeId] = useState<number | undefined>(undefined);

  const { data: tripTypes } = useTripTypesQuery();
  const { data: trips, isLoading } = useTripsQuery({
    pageSize: 6,
    typeId: selectedTypeId,
  });

  const visibleTrips = trips ? trips.slice(0, 6) : [];

  return (
    <section
      id="tours"
      className="bg-[#f0f6f3] py-[64px] sm:py-[76px] lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12">
        {/* Heading Block */}
        <div className="mb-[28px] lg:mb-[42px] flex flex-col items-start justify-between gap-[15px] lg:flex-row lg:items-end lg:gap-[30px]">
          <div>
            <div className="mb-[15px] flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#075c61]">
              <span className="h-0.5 w-[17px] rounded-lg bg-[#efa153]" />
              <span>{t("eyebrow")}</span>
            </div>

            <h2 className="font-heading text-[clamp(32px,3.7vw,54px)] font-extrabold leading-[1.16] tracking-[-0.06em] text-[#123739]">
              {t("title")}
            </h2>

            <p className="mt-[15px] max-w-[580px] text-[17px] leading-[1.6] text-[#607476]">
              {t("subtitle")}
            </p>
          </div>

          {!isLoading && visibleTrips.length > 0 && (
            <span className="text-sm font-medium text-[#607476]">
              Showing {visibleTrips.length} {visibleTrips.length === 1 ? "tour" : "tours"}
            </span>
          )}
        </div>

        {/* Category Filter Pills (.filters) */}
        <div
          className="mb-[29px] lg:mb-9 flex flex-wrap gap-2.5"
          aria-label="Filter tours"
        >
          <button
            type="button"
            onClick={() => setSelectedTypeId(undefined)}
            className={`min-h-[44px] rounded-full border px-[19px] py-[11px] text-sm font-semibold transition-all cursor-pointer ${
              selectedTypeId === undefined
                ? "border-[#075c61] bg-[#075c61] text-white"
                : "border-[#dce5e2] bg-white text-[#607476] hover:border-[#075c61]/40 hover:text-[#123739]"
            }`}
          >
            All tours
          </button>

          {tripTypes?.map((type) => {
            const isActive = selectedTypeId === type.id;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => setSelectedTypeId(type.id)}
                className={`min-h-[44px] rounded-full border px-[19px] py-[11px] text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "border-[#075c61] bg-[#075c61] text-white"
                    : "border-[#dce5e2] bg-white text-[#607476] hover:border-[#075c61]/40 hover:text-[#123739]"
                }`}
              >
                {type.name.trim()}
              </button>
            );
          })}
        </div>

        {/* Loading State Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-[440px] rounded-[22px] border border-[#e1e9e4] bg-white animate-pulse"
              />
            ))}
          </div>
        )}

        {/* 3-Column Tour Grid (.tourgrid) */}
        {!isLoading && visibleTrips.length > 0 && (
          <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
            {visibleTrips.map((trip) => (
              <TourCard key={trip.id} trip={trip} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && visibleTrips.length === 0 && (
          <div className="rounded-[22px] border border-[#e1e9e4] bg-white py-16 text-center text-[#607476]">
            <p className="text-base">{t("noTours")}</p>
          </div>
        )}

        {/* View All Tours CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href={selectedTypeId ? `/trips?typeId=${selectedTypeId}` : "/trips"}
            className="inline-flex min-h-[52px] items-center gap-3 rounded-full border border-[#bccdcb] bg-transparent px-[25px] py-[14px] text-sm sm:text-base font-bold text-[#075c61] transition-all hover:bg-white hover:-translate-y-px"
          >
            <span>{t("viewMore")}</span>
            <span className="text-lg leading-none" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
