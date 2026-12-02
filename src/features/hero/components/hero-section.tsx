"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";

import { useTripTypesQuery } from "@/src/features/categories/api/get-trip-types";
import { useDestinationsQuery } from "@/src/features/categories/api/get-destinations";
import { RevealOnView } from "@/src/components/reveal-on-view";

const FALLBACK_ACTIVITIES = [
  { id: 4, name: "Sea trips" },
  { id: 5, name: "Desert safari" },
  { id: 10, name: "Diving" },
  { id: 6, name: "Cultural tours" },
  { id: 11, name: "Family & fun" },
];

function getTomorrowDateValue() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function HeroSection() {
  const t = useTranslations("Hero");
  const router = useRouter();
  const { data: tripTypes } = useTripTypesQuery();
  const { data: destinations } = useDestinationsQuery(false);

  const [selectedTypeId, setSelectedTypeId] = useState<string>("");
  const [selectedDestinationId, setSelectedDestinationId] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const minDate = getTomorrowDateValue();

  const activities =
    tripTypes && tripTypes.length > 0
      ? tripTypes.map((type) => ({ id: type.id, name: type.name.trim() }))
      : FALLBACK_ACTIVITIES;

  function handleFinderSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const dateInput = form.elements.namedItem("date");

    if (dateInput instanceof HTMLInputElement) {
      dateInput.min = getTomorrowDateValue();
    }

    if (!form.reportValidity()) return;

    const params = new URLSearchParams();
    if (selectedTypeId) params.set("typeId", selectedTypeId);
    if (selectedDestinationId) params.set("destinationId", selectedDestinationId);
    if (selectedDate) params.set("date", selectedDate);
    if (minPrice) params.set("minPrice", minPrice);

    const query = params.toString();
    router.push(query ? `/trips?${query}` : "/trips");
  }

  return (
    <div className="relative w-full">
      {/* ─── V3 Editorial Split Hero ─── */}
      <section
        aria-label={t("ariaLabel")}
        className="relative bg-[#f6f2e9] pt-7 pb-[70px] lg:pt-[38px] lg:pb-[87px] text-[#123739]"
      >
        <div className="mx-auto grid w-full max-w-[1392px] grid-cols-1 items-center gap-[14px] sm:gap-[18px] lg:grid-cols-[0.91fr_1.09fr] lg:gap-[58px] px-[18px] sm:px-[30px] lg:px-12">
          {/* Left Copy Column */}
          <RevealOnView
            direction="left"
            className="relative py-6 sm:py-8 lg:py-[52px]"
          >
            {/* Decorative Sun Sketch SVG */}
            <svg
              className="pointer-events-none absolute right-0.5 top-0 size-[52px] sm:size-[70px] lg:size-[105px] lg:right-5 lg:top-1 rotate-12 text-[#d78f45] opacity-80"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M33 55c-5-13 5-27 18-27 15-1 25 12 20 27-4 12-21 17-31 10-4-3-7-6-7-10zM50 13l1-8m22 15 7-8m7 28 9-3m-10 26 8 5M64 82l3 10M39 82l-3 11M17 67l-8 5M16 43l-10-3m18-19-7-8" />
            </svg>

            {/* Eyebrow */}
            <div className="mb-[15px] flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#075c61]">
              <span className="h-0.5 w-[17px] rounded-lg bg-[#efa153]" />
              <span>{t("eyebrow")}</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading max-w-[650px] text-[48px] font-extrabold leading-[1.04] tracking-[-0.075em] text-[#123739] sm:text-[clamp(48px,8vw,74px)] lg:text-[clamp(48px,5.2vw,78px)]">
              {t("titlePart1")}
              <br />
              {t("titlePart2")}{" "}
              <em className="relative inline-block not-italic text-[#075c61]">
                {t("titleHighlight")}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 left-[3%] h-2 w-[92%] -rotate-2 rounded-[50%] border-t-[3px] border-[#efa153]"
                />
              </em>
            </h1>

            {/* Description */}
            <p className="my-6 max-w-[480px] text-base leading-[1.6] text-[#607476] sm:my-[30px] sm:text-[18px]">
              {t("description")}
            </p>

            {/* Dual Pill CTAs */}
            <div className="flex flex-wrap gap-3.5">
              <Link
                href="/trips"
                className="inline-flex min-h-[46px] sm:min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#efa153] px-[18px] py-3 sm:px-[25px] sm:py-[14px] text-sm sm:text-base font-bold text-[#123739] transition-all hover:bg-[#ffc080] hover:-translate-y-px"
              >
                <span>{t("ctaExplore")}</span>
                <span className="text-xl leading-none" aria-hidden="true">
                  →
                </span>
              </Link>

              <Link
                href="/experiences"
                className="inline-flex min-h-[46px] sm:min-h-[52px] items-center justify-center rounded-full border border-[#b4c6c0] bg-transparent px-[18px] py-3 sm:px-[25px] sm:py-[14px] text-sm sm:text-base font-bold text-[#075c61] transition-all hover:bg-white hover:-translate-y-px"
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </RevealOnView>

          {/* Right Asymmetric Image Column */}
          <RevealOnView
            direction="right"
            delay={0.1}
            className="relative h-[280px] sm:h-[360px] lg:h-[590px] w-full overflow-hidden rounded-[24px_24px_65px_24px] lg:rounded-[32px_32px_110px_32px] bg-[#126b72]"
          >
            <Image
              src="/Hero/orangebay.webp"
              alt={t("imageAlt")}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-center"
            />

            {/* Bottom Teal Vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052e38]/40 via-transparent to-transparent"
            />

            {/* Wave Sketch SVG */}
            <svg
              className="pointer-events-none absolute right-6 top-7 w-[85px] text-white opacity-85"
              viewBox="0 0 120 65"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 18c12-14 23 14 36 0s24 14 36 0 24 14 36 0M15 36c12-14 23 14 36 0s24 14 36 0M30 54c12-14 23 14 36 0s24 14 36 0" />
            </svg>

            {/* Floating Location Pill */}
            <div className="absolute bottom-3.5 left-3.5 lg:bottom-[26px] lg:left-[26px] rounded-full bg-white px-[17px] py-[10px] text-xs font-bold text-[#123739] shadow-sm">
              ◉ &nbsp; {t("locationBadge")}
            </div>
          </RevealOnView>
        </div>
      </section>

      {/* ─── Overlapping Floating Trip Finder ─── */}
      <div className="relative z-20 -mt-[43px]">
        <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12">
          <form
            onSubmit={handleFinderSubmit}
            className="grid grid-cols-2 items-end gap-3 rounded-[22px] border border-[#dfe9e6] bg-white p-4 shadow-[0_18px_45px_rgba(23,75,64,0.06)] sm:gap-3.5 sm:p-5 lg:grid-cols-[1.15fr_1fr_1fr_0.8fr_auto] lg:gap-[22px] lg:px-7 lg:py-6"
          >
            {/* Activity Select */}
            <div className="flex flex-col gap-1.5 lg:border-r lg:border-[#dfe9e6] lg:pr-2.5">
              <label
                htmlFor="finder-activity"
                className="text-[11px] sm:text-[13px] font-bold text-[#607476]"
              >
                {t("finder.activityLabel")}
              </label>
              <select
                id="finder-activity"
                value={selectedTypeId}
                onChange={(e) => setSelectedTypeId(e.target.value)}
                className="min-h-[38px] w-full border-0 bg-white py-1 text-[13px] sm:text-[15px] font-semibold text-[#123739] focus:outline-none"
              >
                <option value="">{t("finder.allExperiences")}</option>
                {activities.map((activity) => (
                  <option key={activity.id} value={String(activity.id)}>
                    {activity.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Destination Select */}
            <div className="flex flex-col gap-1.5 lg:border-r lg:border-[#dfe9e6] lg:pr-2.5">
              <label
                htmlFor="finder-destination"
                className="text-[11px] sm:text-[13px] font-bold text-[#607476]"
              >
                {t("finder.destinationLabel")}
              </label>
              <select
                id="finder-destination"
                value={selectedDestinationId}
                onChange={(e) => setSelectedDestinationId(e.target.value)}
                className="min-h-[38px] w-full border-0 bg-white py-1 text-[13px] sm:text-[15px] font-semibold text-[#123739] focus:outline-none"
              >
                <option value="">{t("finder.anyDestination")}</option>
                {destinations?.map((destination) => (
                  <option key={destination.id} value={String(destination.id)}>
                    {destination.name.trim()}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Picker */}
            <div className="flex flex-col gap-1.5 lg:border-r lg:border-[#dfe9e6] lg:pr-2.5">
              <label
                htmlFor="finder-date"
                className="text-[11px] sm:text-[13px] font-bold text-[#607476]"
              >
                {t("finder.dateLabel")}
              </label>
              <input
                id="finder-date"
                name="date"
                type="date"
                min={minDate}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="min-h-[38px] w-full border-0 bg-white py-1 text-[13px] sm:text-[15px] font-semibold text-[#123739] focus:outline-none"
              />
            </div>

            {/* Minimum Price */}
            <div className="flex flex-col gap-1.5 lg:border-r lg:border-[#dfe9e6] lg:pr-2.5">
              <label
                htmlFor="finder-min-price"
                className="text-[11px] sm:text-[13px] font-bold text-[#607476]"
              >
                {t("finder.minPriceLabel")}
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-[13px] sm:text-[15px] font-semibold text-[#607476]">
                  €
                </span>
                <input
                  id="finder-min-price"
                  name="minPrice"
                  type="number"
                  min={0}
                  step="0.01"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="min-h-[38px] w-full border-0 bg-white py-1 pl-5 text-[13px] sm:text-[15px] font-semibold text-[#123739] focus:outline-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="col-span-2 inline-flex h-[46px] lg:col-span-1 lg:h-[58px] lg:min-w-[172px] items-center justify-center gap-3 rounded-[14px] bg-[#075c61] px-4 lg:px-[22px] text-[13px] sm:text-base font-bold text-white transition-all hover:bg-[#08484d] hover:-translate-y-px cursor-pointer"
            >
              <span>{t("finder.submit")}</span>
              <span className="text-xl leading-none" aria-hidden="true">
                →
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
