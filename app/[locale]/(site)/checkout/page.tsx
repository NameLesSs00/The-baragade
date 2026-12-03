"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ChevronRight, Home, ShoppingBag, ArrowRight } from "lucide-react";
import { CheckoutForm } from "@/src/features/checkout/components/checkout-form";
import { CheckoutSummary } from "@/src/features/checkout/components/checkout-summary";
import { useCartStore } from "@/src/store/use-cart-store";
import type { AppLocale } from "@/src/i18n/locales";
import { RevealOnView } from "@/src/components/reveal-on-view";

function CheckoutContent() {
  const { items } = useCartStore();
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CheckoutPage.empty");

  const [discountEuro, setDiscountEuro] = useState(0);

  if (items.length === 0) {
    return (
      <div className="flex min-h-[75vh] flex-col justify-center bg-[#fdfcf9]">
        <RevealOnView className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border border-[#dfe9e6] bg-[#f0f6f3] text-[var(--color-ocean)] shadow-xs">
            <ShoppingBag size={44} strokeWidth={1.75} />
          </div>

          <h1 className="mb-3 text-2xl font-extrabold text-[var(--color-deep-ocean)] sm:text-3xl">
            {t("title")}
          </h1>
          <p className="mb-8 max-w-md text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            {t("description")}
          </p>

          <Link
            href={`/${locale}/trips`}
            className="inline-flex items-center gap-2 rounded-2xl bg-[var(--color-ocean)] px-8 py-4 font-bold text-white shadow-lg shadow-[#075c61]/20 transition-all hover:bg-[var(--color-ocean-hover)] active:scale-[0.98]"
          >
            <span>{t("cta")}</span>
            <ArrowRight size={16} />
          </Link>
        </RevealOnView>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdfcf9] pb-24">
      {/* Top Breadcrumb Navigation */}
      <nav className="sticky top-0 z-30 border-b border-[#dfe9e6] bg-white/85 py-3.5 shadow-2xs backdrop-blur-md" aria-label="Breadcrumb">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-muted)] sm:text-sm">
            <Link
              href="/"
              className="flex items-center gap-1.5 transition-colors hover:text-[var(--color-ocean)]"
            >
              <Home size={14} className="text-[#8ba9a5]" />
              <span>Home</span>
            </Link>
            
            <ChevronRight size={14} className="text-[#b4d3ce]" />
            
            <Link
              href={`/${locale}/cart`}
              className="transition-colors hover:text-[var(--color-ocean)]"
            >
              Cart
            </Link>
            
            <ChevronRight size={14} className="text-[#b4d3ce]" />

            <span className="font-semibold text-[var(--color-deep-ocean)]">
              Checkout &amp; Confirmation
            </span>
          </div>

          <Link
            href={`/${locale}/cart`}
            className="text-xs font-semibold text-[var(--color-muted)] transition-colors hover:text-[var(--color-ocean)]"
          >
            ← Back to Cart
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-8">
        {/* Title Header */}
        <RevealOnView className="mb-8 flex flex-col gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-ocean)]">
            Step 2 of 2
          </span>
          <h1 className="text-2xl font-extrabold text-[var(--color-deep-ocean)] sm:text-3xl lg:text-4xl">
            Complete Your Reservation
          </h1>
          <p className="text-sm text-[var(--color-muted)]">
            Enter your details below to secure your excursion with free cancellation.
          </p>
        </RevealOnView>

        {/* 2-Column Split */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          {/* Left Side: Form */}
          <RevealOnView className="min-w-0 flex-1" amount={0.05}>
            <CheckoutForm onDiscountChange={setDiscountEuro} />
          </RevealOnView>

          {/* Right Side: Sticky Summary */}
          <aside className="w-full lg:w-[400px] xl:w-[420px] shrink-0 lg:sticky lg:top-20">
            <RevealOnView amount={0.1}>
              <CheckoutSummary discountEuro={discountEuro} />
            </RevealOnView>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default function CheckoutPage() {
  return <CheckoutContent />;
}
