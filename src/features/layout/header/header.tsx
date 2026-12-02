"use client";

import {
  CalendarCheck,
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";

import { TopHeaderBar } from "./top-header-bar";

import { navItems } from "@/src/features/layout/constants/navigation";
import { BrandLogo } from "@/src/shared/components/brand-logo";
import { useCartStore } from "@/src/store/use-cart-store";
import { useSavedTripsStore } from "@/src/store/use-saved-trips-store";
import { useDestinationsQuery } from "@/src/features/categories/api/get-destinations";
import { locales, type AppLocale } from "@/src/i18n/locales";

const LANGUAGE_INFO: Record<
  AppLocale,
  { labelKey: "english" | "french" | "german" | "polish"; flagUrl: string; code: string }
> = {
  en: { labelKey: "english", flagUrl: "https://flagcdn.com/gb.svg", code: "EN" },
  // fr: { labelKey: "french",  flagUrl: "https://flagcdn.com/fr.svg", code: "FR" },
  // de: { labelKey: "german",  flagUrl: "https://flagcdn.com/de.svg", code: "DE" },
  // pl: { labelKey: "polish",  flagUrl: "https://flagcdn.com/pl.svg", code: "PL" },
};

// Resilient default destinations in case API is offline or loading
const DEFAULT_DESTINATIONS = [
  { id: 2, name: "Hurghada" },
  { id: 5, name: "Cairo" },
  { id: 6, name: "Luxor" },
  { id: 4, name: "Aswan" },
  { id: 3, name: "Giza" },
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0 },
};

const headerEntranceVariants = {
  hidden: { opacity: 0, y: -42 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: "easeOut" as const },
  },
};

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"destinations" | null>(null);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileOpenMenu, setMobileOpenMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale() as AppLocale;
  const headerT = useTranslations("Header");
  const navT = useTranslations("Navigation");
  const localeT = useTranslations("LocaleSwitcher");
  const cartItemsCount = useCartStore((state) => state.items.length);
  const savedTripsCount = useSavedTripsStore((state) => state.savedTripIds.length);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const entranceControls = useAnimationControls();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      entranceControls.set("visible");
      return;
    }

    entranceControls.set("hidden");
    void entranceControls.start("visible");
  }, [entranceControls, shouldReduceMotion]);

  // Track window scroll to elevate sticky header with shadow
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 8);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch destinations for dropdown
  const { data: destinations } = useDestinationsQuery(false);
  const displayDestinations =
    destinations && destinations.length > 0 ? destinations : DEFAULT_DESTINATIONS;

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setActiveDropdown(null);
      }
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function getLocalizedHref(href: string) {
    return href;
  }

  function getPathWithoutLocale(path: string) {
    return path.replace(/^\/(en|fr|de|pl)(?=\/|$)/, "") || "/";
  }

  function isActiveHref(href: string) {
    const pathWithoutLocale = getPathWithoutLocale(pathname);
    if (href === "/") return pathWithoutLocale === "/";
    return href.startsWith("/") && pathWithoutLocale.startsWith(href);
  }

  function handleLanguageSelect(nextLocale: AppLocale) {
    if (nextLocale === locale) {
      setLangDropdownOpen(false);
      return;
    }
    const pathWithoutLocale = getPathWithoutLocale(pathname);
    const query = window.location.search;
    router.push(`/${nextLocale}${pathWithoutLocale}${query}`);
    setLangDropdownOpen(false);
  }

  function getLanguageName(targetLocale: AppLocale) {
    return localeT(LANGUAGE_INFO[targetLocale].labelKey);
  }

  return (
    <motion.header
      initial={false}
      animate={entranceControls}
      variants={headerEntranceVariants}
      className={`sticky top-0 z-50 w-full bg-white border-b border-[#edf1ef] transition-shadow duration-200 ${
        isScrolled ? "shadow-[0_4px_20px_rgba(6,62,66,0.06)]" : ""
      }`}
    >
      {/* Desktop & Mobile Top Utility Bar */}
      <TopHeaderBar />

      <div className="mx-auto flex h-[68px] sm:h-[79px] lg:h-[88px] w-full max-w-[1392px] items-center justify-between gap-6 px-[18px] sm:px-[30px] lg:px-12">
        {/* Brand Logo */}
        <BrandLogo variant="light" href={getLocalizedHref("/")} />

        {/* Desktop Primary Navigation */}
        <nav
          className="hidden items-center gap-[30px] lg:flex"
          aria-label="Primary"
          ref={dropdownRef}
        >
          {navItems.map((item) => {
            const isActive = isActiveHref(item.href);
            const isMenuOpen = activeDropdown === item.menuType;

            if (item.hasMenu) {
              return (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDropdown((prev) =>
                        prev === item.menuType ? null : (item.menuType ?? null)
                      )
                    }
                    className={`group relative flex h-14 items-center gap-1 text-[14px] font-semibold transition-colors cursor-pointer ${
                      isActive || isMenuOpen
                        ? "text-[#075c61]"
                        : "text-[#123739] hover:text-[#075c61]"
                    }`}
                  >
                    <span>{navT(item.labelKey)}</span>
                    <ChevronDown
                      size={14}
                      strokeWidth={2.2}
                      className={`text-[#607476] transition-transform duration-200 ${
                        isMenuOpen ? "rotate-180 text-[#075c61]" : "group-hover:text-[#075c61]"
                      }`}
                    />
                  </button>

                  {/* Destinations Dropdown Card */}
                  <AnimatePresence>
                    {isMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="absolute left-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-[#dfe9e6] bg-white p-2 shadow-[0_12px_36px_rgba(6,62,66,0.1)] z-50"
                      >
                        <Link
                          href={getLocalizedHref("/experiences")}
                          className="flex items-center justify-between rounded-xl bg-[#f0f6f3] px-3.5 py-2.5 text-sm font-bold text-[#075c61] transition-colors hover:bg-[#e1eeea]"
                          onClick={() => setActiveDropdown(null)}
                        >
                          <span>{navT("allDestinations")}</span>
                          <span className="text-base leading-none">&rarr;</span>
                        </Link>
                        <div className="my-1.5 h-px bg-[#edf1ef]" />
                        <div className="flex flex-col gap-0.5">
                          {displayDestinations.map((dest) => (
                            <Link
                              key={dest.id}
                              href={getLocalizedHref(`/trips?destinationId=${dest.id}`)}
                              onClick={() => setActiveDropdown(null)}
                              className="group flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium text-[#123739] transition-all hover:bg-[#f0f6f3] hover:text-[#075c61]"
                            >
                              <span className="flex items-center gap-2">
                                <MapPin
                                  size={14}
                                  className="text-[#607476] transition-colors group-hover:text-[#075c61]"
                                />
                                <span>{dest.name.trim()}</span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={getLocalizedHref(item.href)}
                className={`relative flex h-14 items-center text-[14px] font-semibold transition-colors ${
                  isActive
                    ? "text-[#075c61]"
                    : "text-[#123739] hover:text-[#075c61]"
                }`}
              >
                <span>{navT(item.labelKey)}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Cluster */}
        <div className="flex shrink-0 items-center gap-[15px]">
          {/* Language Switcher Pill (Temporarily hidden for English-only mode) */}
          {/*
          <div className="relative" ref={langDropdownRef}>
            <button
              className="flex h-10 items-center gap-2 rounded-full border border-gray-200 bg-white px-3 text-[#1E232A] shadow-xs transition hover:border-gray-300 hover:bg-gray-50/60 sm:px-3.5 cursor-pointer"
              type="button"
              aria-expanded={langDropdownOpen}
              aria-label={localeT("label")}
              onClick={() => setLangDropdownOpen((prev) => !prev)}
            >
              <img
                src={LANGUAGE_INFO[locale].flagUrl}
                alt={getLanguageName(locale)}
                className="h-4 w-5 shrink-0 rounded-[3px] object-cover shadow-xs"
              />
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E232A]">
                {LANGUAGE_INFO[locale].code}
              </span>
              <ChevronDown
                size={14}
                strokeWidth={2.4}
                className={`text-[#6B7280] transition-transform duration-200 ${
                  langDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {langDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 top-full mt-2 w-44 overflow-hidden rounded-2xl border border-gray-100 bg-white p-1.5 shadow-[0_12px_36px_rgba(15,23,42,0.12)] z-50"
                >
                  <div className="flex flex-col gap-0.5">
                    {locales.map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => handleLanguageSelect(l)}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          locale === l
                            ? "bg-orange-50 text-[#F36F21]"
                            : "text-[#374151] hover:bg-gray-50 hover:text-[#1E232A]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={LANGUAGE_INFO[l].flagUrl}
                            alt={getLanguageName(l)}
                            className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover shadow-xs"
                          />
                          <span>{getLanguageName(l)}</span>
                        </div>
                        {locale === l && (
                          <Check size={14} strokeWidth={2.5} className="text-[#F36F21]" />
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          */}

          {/* Saved Trips (Wishlist) Icon */}
          <Link
            href={getLocalizedHref("/saved-trips")}
            className="relative flex items-center gap-1 p-2 text-[#123739] transition-colors hover:text-[#075c61]"
            aria-label={headerT("openSavedTrips")}
          >
            <Heart
              size={21}
              strokeWidth={1.7}
              className={
                mounted && savedTripsCount > 0
                  ? "fill-red-500 text-red-500"
                  : "text-[#123739]"
              }
            />
            {mounted && savedTripsCount > 0 && (
              <span className="text-xs font-bold">{savedTripsCount}</span>
            )}
          </Link>

          {/* Minimal Cart Button (matching V3 .cart) */}
          <Link
            href={getLocalizedHref("/cart")}
            className="relative flex items-center gap-1.5 p-2 text-[#123739] transition-colors hover:text-[#075c61]"
            aria-label={headerT("openCart")}
          >
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M3 3h2l2.5 12h11L21 7H6" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
            </svg>
            <span className="text-xs font-bold">{cartItemsCount}</span>
          </Link>

          {/* Book a tour Pill CTA (matching V3 .btn.small) */}
          <Link
            href={getLocalizedHref("/trips")}
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#075c61] px-[18px] py-[11px] min-h-[44px] text-sm font-bold text-white transition-all hover:bg-[#08484d] hover:-translate-y-px active:scale-95"
          >
            <span>Book a tour</span>
            <span className="text-lg leading-none" aria-hidden="true">↗</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="flex items-center justify-center rounded-lg p-2 text-[#123739] transition hover:bg-[#f0f6f3] lg:hidden cursor-pointer"
            type="button"
            aria-label={isOpen ? headerT("closeMenu") : headerT("openMenu")}
            aria-controls="mobile-navigation"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-gray-100 bg-white lg:hidden shadow-lg"
            aria-label="Mobile primary"
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="mx-auto flex max-w-[1340px] flex-col gap-1 px-5 pb-6 pt-3"
            >
              {navItems.map((item) => {
                const isActive = isActiveHref(item.href);

                if (item.hasMenu) {
                  const isMenuExpanded = mobileOpenMenu === item.menuType;
                  return (
                    <motion.div variants={itemVariants} key={item.label}>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileOpenMenu((prev) =>
                            prev === item.menuType ? null : (item.menuType ?? null)
                          )
                        }
                        className={`flex min-h-11 w-full items-center justify-between text-base font-semibold transition-colors ${
                          isActive || isMenuExpanded ? "text-[#075c61]" : "text-[#123739]"
                        }`}
                      >
                        <span>{navT(item.labelKey)}</span>
                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-200 ${
                            isMenuExpanded ? "rotate-180 text-[#075c61]" : "text-[#607476]"
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isMenuExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            className="flex flex-col gap-1 overflow-hidden pl-4 pb-2"
                          >
                            <Link
                              href={getLocalizedHref("/experiences")}
                              onClick={() => setIsOpen(false)}
                              className="flex min-h-9 items-center text-sm font-bold text-[#075c61]"
                            >
                              {navT("allDestinations")} &rarr;
                            </Link>
                            {displayDestinations.map((dest) => (
                              <Link
                                key={dest.id}
                                href={getLocalizedHref(`/trips?destinationId=${dest.id}`)}
                                onClick={() => setIsOpen(false)}
                                className="flex min-h-9 items-center gap-2 text-sm text-[#607476] hover:text-[#075c61] transition-colors"
                              >
                                <MapPin size={14} className="text-[#607476]" />
                                <span>{dest.name.trim()}</span>
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                }

                return (
                  <motion.div variants={itemVariants} key={item.label}>
                    <Link
                      href={getLocalizedHref(item.href)}
                      onClick={() => setIsOpen(false)}
                      className={`flex min-h-11 items-center justify-between text-base font-semibold transition-colors ${
                        isActive ? "text-[#075c61]" : "text-[#123739]"
                      }`}
                    >
                      <span>{navT(item.labelKey)}</span>
                    </Link>
                  </motion.div>
                );
              })}

              {/* Mobile Saved Trips Link */}
              <motion.div variants={itemVariants}>
                <Link
                  href={getLocalizedHref("/saved-trips")}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-11 items-center justify-between text-base font-semibold text-[#123739] hover:text-[#075c61] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Heart size={18} className={mounted && savedTripsCount > 0 ? "text-red-500 fill-red-500" : "text-[#607476]"} />
                    <span>{headerT("openSavedTrips")}</span>
                  </span>
                  {mounted && savedTripsCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#075c61] px-1.5 text-[11px] font-bold text-white">
                      {savedTripsCount}
                    </span>
                  )}
                </Link>
              </motion.div>

              <div className="pt-3">
                <Link
                  href={getLocalizedHref("/trips")}
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#075c61] py-3 text-sm font-semibold text-white shadow-md active:scale-98 transition-transform"
                >
                  <CalendarCheck size={16} strokeWidth={2.3} />
                  <span>{headerT("bookNow")}</span>
                </Link>
              </div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
