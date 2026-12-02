"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

/**
 * CTA Section - "One holiday. A world of adventures."
 * Matches the V3 design with contained card, decorative wave sketch, and gold button
 */
export function CtaSection() {
  const t = useTranslations("Cta");

  return (
    <section className="cta py-0 bg-[#fdfcf9]" id="contact">
      <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12">
        <div className="relative isolate flex min-h-[240px] w-full flex-col items-start justify-between gap-8 overflow-hidden rounded-[28px] bg-[#075c61] px-[24px] py-[30px] sm:px-[35px] sm:py-[35px] lg:flex-row lg:items-center lg:gap-10 lg:px-[56px] lg:py-[48px]">
          {/* Content (z-index above sketch) */}
          <div className="relative z-10">
            <h2 className="font-heading max-w-[650px] text-[30px] font-extrabold leading-[1.16] tracking-[-0.06em] text-white sm:text-[35px] lg:text-[46px]">
              One holiday. A world of adventures.
            </h2>
            <p className="mt-[10px] max-w-[650px] text-[15px] leading-[1.7] text-[#c9e3df]">
              Find the experience that makes your Red Sea getaway unforgettable.
            </p>
          </div>

          {/* CTA Button (z-index above sketch) */}
          <Link
            href="/trips"
            className="relative z-10 inline-flex shrink-0 items-center gap-3 rounded-full bg-[#efa153] px-[25px] py-[14px] min-h-[52px] text-[15px] font-bold text-[#123739] transition-all hover:bg-[#ffc080] hover:-translate-y-px active:scale-95"
          >
            <span>Find your tour</span>
            <span className="text-xl leading-none" aria-hidden="true">→</span>
          </Link>

          {/* Decorative Wave Sketch SVG (positioned bottom-right) */}
          <svg
            className="cta-sketch pointer-events-none absolute bottom-[-28px] right-[225px] z-0 hidden h-auto w-[240px] text-[#a6d8d1] opacity-[0.22] sm:right-[120px] lg:block lg:right-[225px]"
            viewBox="0 0 240 160"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5 110c19-22 38 22 57 0s38 22 57 0 38 22 57 0 38 22 57 0M8 139c19-22 38 22 57 0s38 22 57 0 38 22 57 0M69 92h106l-15 16H85L69 92zM116 17v73m0-73L76 83h40m6-57 40 57h-40" />
          </svg>

          {/* Alternative smaller sketch for mobile/tablet */}
          <svg
            className="cta-sketch pointer-events-none absolute bottom-0 right-0 z-0 h-auto w-[160px] text-[#a6d8d1] opacity-[0.18] sm:w-[180px] lg:hidden"
            viewBox="0 0 240 160"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5 110c19-22 38 22 57 0s38 22 57 0 38 22 57 0 38 22 57 0M8 139c19-22 38 22 57 0s38 22 57 0 38 22 57 0M69 92h106l-15 16H85L69 92zM116 17v73m0-73L76 83h40m6-57 40 57h-40" />
          </svg>
        </div>
      </div>
    </section>
  );
}
