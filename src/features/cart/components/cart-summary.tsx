"use client";

import { AppImage } from "@/src/shared/components/app-image";
import { X, CalendarDays, ArrowRight, ShieldCheck, Zap, Lock, ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { useCartStore } from "@/src/store/use-cart-store";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import type { AppLocale } from "@/src/i18n/locales";
import { Link } from "@/src/i18n/navigation";

// Summary mini cards
const summaryCardContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const summaryCardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
};

const dateLocaleByLocale: Record<AppLocale, string> = {
  en: "en-GB",
  fr: "fr-FR",
  de: "de-DE",
  pl: "pl-PL",
};

export function CartSummary() {
  const { items, removeItem, getCartTotal } = useCartStore();
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CartPage.summary");
  const total = getCartTotal();

  if (items.length === 0) {
    return (
      <div className="flex w-full flex-col gap-4 rounded-[22px] border border-[#dfe9e6] bg-white p-6 lg:w-[380px] lg:p-7 shadow-[0_6px_24px_rgba(18,55,57,0.04)]">
        <h2 className="font-heading text-lg font-bold text-[#123739]">{t("title")}</h2>
        <p className="text-sm text-[#607476]">{t("empty")}</p>
      </div>
    );
  }

  const currencyName = items[0]?.trip.currencyName || "EUR";

  return (
    <div className="flex w-full flex-col gap-6 rounded-[22px] border border-[#dfe9e6] bg-white p-6 sm:p-7 shadow-[0_10px_30px_rgba(18,55,57,0.06)] lg:w-[420px]">
      <div className="flex items-center justify-between border-b border-[#dfe9e6] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f0f6f3] text-[#075c61]">
            <ShoppingBag size={17} />
          </div>
          <h2 className="font-heading text-lg font-extrabold text-[#123739]">{t("title")}</h2>
        </div>
        <span className="rounded-full bg-[#f0f6f3] px-2.5 py-0.5 text-xs font-bold text-[#075c61]">
          {t("itemCount", { count: items.length })}
        </span>
      </div>

      {/* Mini tour cards in summary */}
      <motion.div
        variants={summaryCardContainerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-3"
      >
        {items.map((item) => {
          const primaryImage =
            item.trip.images.find((img) => img.isPrimary) ?? item.trip.images[0];
          
          const formattedDate = new Date(item.date).toLocaleDateString(
            dateLocaleByLocale[locale] || "en-GB",
            {
              day: "numeric",
              month: "short",
              year: "numeric",
            },
          );

          return (
            <motion.div
              key={item.id}
              variants={summaryCardVariants}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#dfe9e6] bg-[#fdfcf9] p-3 transition-colors hover:bg-[#f0f6f3]/50"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#dfe9e6] bg-[#f6f2e9]">
                  <AppImage
                    src={primaryImage?.imageUrl}
                    alt={item.trip.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="truncate text-xs sm:text-sm font-bold text-[#123739]">
                    {item.trip.name}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#607476] font-medium">
                    <CalendarDays size={12} className="text-[#075c61]" />
                    <span>{formattedDate}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={t("removeAria", { name: item.trip.name })}
                className="shrink-0 p-1 text-[#607476] transition-colors hover:text-rose-600 cursor-pointer"
              >
                <X size={15} />
              </button>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Pricing Breakdown */}
      <div className="flex flex-col gap-2.5 pt-2 border-t border-[#dfe9e6] text-xs sm:text-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-[#607476]">
          {t("package")}
        </span>
        
        {items.map((item) => (
          <div key={`breakdown-${item.id}`} className="flex flex-col gap-1 text-[#607476]">
            {item.adultCount > 0 && (
              <div className="flex items-center justify-between">
                <span>
                  {t("adult")}: {item.adultCount} ×{" "}
                  {item.trip.adultPrice === 0 ? t("custom") : formatPrice(item.trip.adultPrice, item.trip.currencyName)}
                </span>
                <span className="font-semibold text-[#123739]">
                  {item.trip.adultPrice === 0 ? t("custom") : formatPrice(item.adultCount * item.trip.adultPrice, item.trip.currencyName)}
                </span>
              </div>
            )}
            {item.childCount > 0 && item.trip.childPrice > 0 && (
              <div className="flex items-center justify-between">
                <span>
                  {t("child")}: {item.childCount} ×{" "}
                  {formatPrice(item.trip.childPrice, item.trip.currencyName)}
                </span>
                <span className="font-semibold text-[#123739]">
                  {formatPrice(item.childCount * item.trip.childPrice, item.trip.currencyName)}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="h-px w-full bg-[#dfe9e6]" />

      {/* Grand Total */}
      <div className="flex items-baseline justify-between">
        <div className="flex flex-col">
          <span className="text-base font-bold text-[#123739]">{t("total")}</span>
          <span className="text-[11px] text-[#607476]">{t("taxesIncluded")}</span>
        </div>
        <span className="font-heading text-2xl font-black text-[#075c61]">
          {items.some(item => (item.trip.adultPrice === 0 && item.adultCount > 0) || (item.trip.childPrice === 0 && item.childCount > 0))
            ? total > 0 
              ? t("priceWithCustom", {
                  price: formatPrice(total, currencyName),
                  custom: t("custom"),
                })
              : t("contactUs")
            : formatPrice(total, currencyName)}
        </span>
      </div>
      
      {/* Checkout Actions */}
      <div className="flex flex-col gap-3 pt-2">
        <Link
          href="/checkout"
          className="w-full rounded-full bg-[#075c61] py-4 text-center text-sm sm:text-base font-bold text-white shadow-lg shadow-[#075c61]/20 transition-all hover:bg-[#08484d] active:scale-[0.99] flex items-center justify-center gap-2"
        >
          <span>{t("checkout")}</span>
          <ArrowRight size={17} />
        </Link>

        <Link
          href="/trips"
          className="text-center text-xs font-semibold text-[#607476] hover:text-[#075c61] transition-colors"
        >
          {t("continueExploring")}
        </Link>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-col gap-2 rounded-2xl bg-[#f0f6f3]/70 p-4 text-xs text-[#123739] border border-[#dfe9e6]">
        <div className="flex items-center gap-2">
          <Zap size={14} className="text-[#efa153] shrink-0" />
          <span>{t("trust.instantConfirmation")}</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className="text-[#075c61] shrink-0" />
          <span>{t("trust.freeCancellation")}</span>
        </div>
        <div className="flex items-center gap-2">
          <Lock size={14} className="text-[#075c61] shrink-0" />
          <span>{t("trust.secureCheckout")}</span>
        </div>
      </div>
    </div>
  );
}
