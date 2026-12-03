"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { RevealOnView } from "@/src/components/reveal-on-view";
import { useTripsQuery } from "@/src/features/tours/api/get-trips";
import { TripsBreadcrumb } from "./trips-breadcrumb";
import { TripsGrid } from "./trips-grid";
import { TripsHero } from "./trips-hero";
import { TripsSidebar } from "./trips-sidebar";
import { TripsToolbar } from "./trips-toolbar";

function getMinPrice(value: string | null) {
  if (!value) return undefined;

  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? price : undefined;
}

function getAvailableWeekday(dateValue: string | null) {
  if (!dateValue) return null;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateValue);
  if (!match) return null;

  const [, yearValue, monthValue, dayValue] = match;
  const year = Number(yearValue);
  const month = Number(monthValue);
  const day = Number(dayValue);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  const tomorrow = new Date();
  tomorrow.setHours(0, 0, 0, 0);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (date < tomorrow) return null;

  return [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ][date.getDay()];
}

export function TripsPage() {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const searchParams = useSearchParams();
  const t = useTranslations("TripsPage");
  const shouldReduceMotion = useReducedMotion();

  // Seed initial filter from URL query param (e.g. from Destinations page or Footer)
  const destParam = searchParams.get("destinationId");
  const typeParam = searchParams.get("typeId") || searchParams.get("tripTypeId");
  const minPriceParam = searchParams.get("minPrice");
  const selectedWeekday = getAvailableWeekday(searchParams.get("date"));

  const initialDestinationId = destParam ? Number(destParam) : undefined;
  const initialTypeId = typeParam ? Number(typeParam) : undefined;
  const initialMinPrice = getMinPrice(minPriceParam);

  // Filter state
  const [filters, setFilters] = useState<{
    destinationId?: number;
    minPrice?: number;
    maxPrice?: number;
    typeId?: number;
    searchItem?: string;
  }>({
    destinationId: initialDestinationId,
    minPrice: initialMinPrice,
    typeId: initialTypeId,
  });

  // Debounce the search input to avoid spamming the API
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setFilters((prev) => ({ ...prev, searchItem: searchInput || undefined }));
    }, 500);
    return () => clearTimeout(handler);
  }, [searchInput]);

  // Sync destinationId and typeId from URL whenever they change
  useEffect(() => {
    const destId = searchParams.get("destinationId");
    const typeId = searchParams.get("typeId") || searchParams.get("tripTypeId");
    const minPrice = getMinPrice(searchParams.get("minPrice"));
    setFilters((prev) => ({
      ...prev,
      destinationId: destId ? Number(destId) : undefined,
      minPrice,
      typeId: typeId ? Number(typeId) : undefined,
    }));
  }, [searchParams]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const {
    data,
    isLoading,
    error,
  } = useTripsQuery({
    destinationId: filters.destinationId,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    typeId: filters.typeId,
    searchItem: filters.searchItem,
    pageSize: 50,
  });

  const trips = (data || []).filter((trip) =>
    selectedWeekday
      ? trip.availableDays.some(
          (day) => day.trim().toLowerCase() === selectedWeekday.toLowerCase(),
        )
      : true,
  );
  const totalPages = Math.ceil(trips.length / 9);
  const paginatedTrips = trips.slice((currentPage - 1) * 9, currentPage * 9);

  const clearFilters = () => {
    setFilters({});
    setSearchInput("");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <TripsHero />

      <main className="mx-auto w-full max-w-[1680px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <RevealOnView>
          <TripsBreadcrumb />
        </RevealOnView>

        <div className="flex flex-col items-start gap-8 lg:flex-row lg:gap-8 xl:gap-10">
          {/* Desktop Sidebar (Sticky) */}
          <div className="hidden lg:block lg:sticky lg:top-28">
            <TripsSidebar
              filters={filters}
              setFilters={setFilters}
              onClearFilters={clearFilters}
            />
          </div>

          {/* Mobile Filters Overlay */}
          <AnimatePresence initial={false}>
            {isMobileFiltersOpen && (
              <motion.div
                key="mobile-filters-overlay"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs lg:hidden"
              >
                <motion.div
                  initial={shouldReduceMotion ? false : { x: "100%" }}
                  animate={{ x: 0 }}
                  exit={shouldReduceMotion ? undefined : { x: "100%" }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.28,
                    ease: "easeInOut",
                  }}
                  className="h-full w-[85%] max-w-sm overflow-y-auto bg-white p-6 shadow-2xl"
                >
                  <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
                    <h2 className="text-lg font-extrabold text-[#1E232A]">
                      {t("mobileFilters.title")}
                    </h2>
                    <button
                      onClick={() => setIsMobileFiltersOpen(false)}
                      aria-label={t("mobileFilters.closeButton")}
                      className="flex size-9 items-center justify-center rounded-full bg-slate-100 text-[#1E232A] transition-colors hover:bg-slate-200 cursor-pointer"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <TripsSidebar
                    filters={filters}
                    setFilters={setFilters}
                    onClearFilters={clearFilters}
                  />
                  <div className="mt-8">
                    <button
                      onClick={() => setIsMobileFiltersOpen(false)}
                      className="w-full rounded-full bg-[#075c61] py-3.5 text-center text-sm font-bold text-white shadow-md transition-all hover:bg-[#064a4e] active:scale-98 cursor-pointer"
                    >
                      {t("mobileFilters.applyButton")}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Grid Content */}
          <div className="w-full lg:flex-1">
            <RevealOnView direction="right" delay={0.04}>
              <TripsToolbar
                totalCount={trips?.length || 0}
                searchItem={searchInput}
                setSearchItem={setSearchInput}
                onOpenMobileFilters={() => setIsMobileFiltersOpen(true)}
              />
            </RevealOnView>
            <TripsGrid
              trips={paginatedTrips}
              isLoading={isLoading}
              error={error}
              onResetFilters={clearFilters}
            />
            
            {/* Pagination */}
            {!isLoading && !error && trips.length > 0 && totalPages > 1 && (
              <RevealOnView delay={0.06}>
                <div className="mt-12 flex items-center justify-center gap-2 pt-6">
                  <button
                    onClick={() => {
                      setCurrentPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 380, behavior: "smooth" });
                    }}
                    aria-label={t("pagination.previous")}
                    disabled={currentPage === 1}
                    className="flex size-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#1E232A] shadow-xs transition-colors hover:border-gray-300 hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {[...Array(totalPages)].map((_, i) => {
                      const page = i + 1;
                      return (
                        <button
                          key={page}
                          onClick={() => {
                            setCurrentPage(page);
                            window.scrollTo({ top: 380, behavior: "smooth" });
                          }}
                          aria-label={t("pagination.goToPage", { page })}
                          className={`flex size-10 items-center justify-center rounded-full text-xs font-bold transition-all cursor-pointer ${
                            currentPage === page
                              ? "bg-[#075c61] text-white shadow-md shadow-[#075c61]/20"
                              : "border border-[#dfe9e6] bg-white text-[#123739] shadow-xs hover:border-[#075c61] hover:bg-[#f0f6f3]"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => {
                      setCurrentPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 380, behavior: "smooth" });
                    }}
                    aria-label={t("pagination.next")}
                    disabled={currentPage === totalPages}
                    className="flex size-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#1E232A] shadow-xs transition-colors hover:border-gray-300 hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </RevealOnView>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
