"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { useTripTypesQuery } from "@/src/features/categories/api/get-trip-types";
import { CategoryCard } from "@/src/features/categories/components/category-card";

export function CategoriesSection() {
  const { data: tripTypes, isLoading, error } = useTripTypesQuery();
  const t = useTranslations("Categories");

  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef({
    active: false,
    moved: false,
    startX: 0,
    scrollLeft: 0,
  });

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    const threshold = 4;

    setCanScrollLeft(el.scrollLeft > threshold);
    setCanScrollRight(maxScroll - el.scrollLeft > threshold);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState, tripTypes]);

  const scrollByCards = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;

    const step = Math.max(el.clientWidth * 0.75, 280);
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = scrollRef.current;
    if (!el) return;

    dragState.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const el = scrollRef.current;
    if (!el) return;

    const deltaX = e.clientX - dragState.current.startX;
    if (!dragState.current.moved && Math.abs(deltaX) > 6) {
      dragState.current.moved = true;
      setIsDragging(true);
    }

    if (dragState.current.moved) {
      el.scrollLeft = dragState.current.scrollLeft - deltaX;
    }
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setTimeout(() => {
      dragState.current.moved = false;
      setIsDragging(false);
    }, 0);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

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
          <div className="flex gap-3 sm:gap-[22px] overflow-hidden">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-[230px] sm:h-[270px] lg:h-[330px] w-[74%] sm:w-[calc(50%-11px)] md:w-[calc(33.333%-15px)] lg:w-[calc(25%-16.5px)] shrink-0 animate-pulse rounded-[15px] sm:rounded-[22px] bg-[#dfe9e6]"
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

  const isScrollable = canScrollLeft || canScrollRight;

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

          <div className="flex items-end gap-5 self-stretch sm:self-auto lg:ml-auto">
            {/* Route Sketch SVG */}
            <svg
              className="hidden md:block h-[85px] w-[210px] shrink-0 text-[#0d7778] opacity-55 pointer-events-none"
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

            {/* Carousel Controls */}
            {isScrollable && (
              <div className="ml-auto flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollByCards("left")}
                  disabled={!canScrollLeft}
                  aria-label={t("scrollLeft")}
                  className="grid size-11 place-items-center rounded-full border border-[#bccdcb] bg-white text-[#123739] shadow-xs transition-all duration-200 hover:border-[#075c61] hover:bg-[#075c61] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#bccdcb] disabled:hover:bg-white disabled:hover:text-[#123739]"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCards("right")}
                  disabled={!canScrollRight}
                  aria-label={t("scrollRight")}
                  className="grid size-11 place-items-center rounded-full border border-[#bccdcb] bg-white text-[#123739] shadow-xs transition-all duration-200 hover:border-[#075c61] hover:bg-[#075c61] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#bccdcb] disabled:hover:bg-white disabled:hover:text-[#123739]"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Horizontal Category Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            onScroll={updateScrollState}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            onClickCapture={handleClickCapture}
            className={`flex gap-3 sm:gap-[22px] overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              isDragging
                ? "cursor-grabbing select-none"
                : "cursor-grab scroll-smooth snap-x snap-mandatory"
            }`}
          >
            {tripTypes.map((tripType) => (
              <div
                key={tripType.id}
                className="w-[74%] sm:w-[calc(50%-11px)] md:w-[calc(33.333%-15px)] lg:w-[calc(25%-16.5px)] shrink-0 snap-start"
              >
                <CategoryCard
                  tripType={tripType}
                  subtitle={t("exploreTrips")}
                />
              </div>
            ))}
          </div>

          {/* Subtle Scroll Progress Indicator */}
          {isScrollable && (
            <div className="mt-5 flex justify-center">
              <div className="h-1 w-28 overflow-hidden rounded-full bg-[#dfe9e6]">
                <div
                  className="h-full rounded-full bg-[#075c61] transition-[width] duration-150 ease-out"
                  style={{ width: `${Math.max(20, scrollProgress * 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
