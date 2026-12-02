"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { useTripTypesQuery } from "@/src/features/categories/api/get-trip-types";
import { BrandLogo } from "@/src/shared/components/brand-logo";
import { SITE, telHref } from "@/src/shared/config/site-config";

export function Footer() {
  const footerT = useTranslations("Footer");
  const { data: tripTypes } = useTripTypesQuery();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const defaultCategories = [
    { id: 4, name: "Sea trips & islands" },
    { id: 5, name: "Desert safari" },
    { id: 10, name: "Scuba diving" },
    { id: 6, name: "Cairo & Luxor" },
    { id: 11, name: "Family & fun" },
  ];

  const categoriesToDisplay =
    mounted && tripTypes && tripTypes.length > 0
      ? tripTypes.slice(0, 5).map((cat) => ({ id: cat.id, name: cat.name.trim() }))
      : defaultCategories;

  return (
    <footer className="mt-14 sm:mt-20 lg:mt-20 w-full bg-[#063438] text-[#c3dad6] pb-[25px]">
      <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12 pt-[45px] lg:pt-[66px]">
        {/* Top Lead Strip (.footer-lead) */}
        <div className="mb-12 flex flex-col items-start justify-between gap-5 border-b border-white/[0.25] pb-10 lg:flex-row lg:items-center lg:gap-10 lg:pb-10">
          <div>
            <div className="mb-3 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#a7d8cf]">
              <span className="h-0.5 w-[17px] rounded-lg bg-[#efa153]" />
              <span>The Red Sea is calling</span>
            </div>
            <h2 className="font-heading text-[28px] font-extrabold leading-[1.16] tracking-[-0.06em] text-white sm:text-[35px] max-w-[650px]">
              Let's make your holiday memorable.
            </h2>
            <p className="mt-2.5 max-w-[650px] text-[15px] leading-[1.7] text-[#c3dad6]">
              Discover an adventure that feels like you, from a slow island day
              to a thrilling desert escape.
            </p>
          </div>

          <Link
            href="/trips"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#efa153] px-[25px] py-[14px] min-h-[52px] text-[15px] font-bold text-[#123739] transition-all hover:bg-[#08484d] hover:-translate-y-px active:scale-95"
          >
            <span>Explore all experiences</span>
            <span className="text-xl leading-none" aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* 4-Column Footer Grid (.footgrid) */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-[26px] sm:gap-[30px] lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-[52px]">
          {/* Column 1: Brand, Short Intro & Sun-Wave Mark */}
          <div className="col-span-2 lg:col-span-1">
            <BrandLogo variant="dark" href="/" />

            <p className="mt-5 max-w-full sm:max-w-[290px] text-[15px] leading-[1.7] text-[#c3dad6]">
              Your starting point for sea trips, desert adventures and cultural discoveries on Egypt's Red Sea coast.
            </p>

            {/* Sun-Wave Mark SVG */}
            <svg
              className="mt-[25px] block h-[50px] w-[114px] text-[#efa153] opacity-80"
              viewBox="0 0 120 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 30c10-12 20 12 30 0s20 12 30 0 20 12 30 0 15 5 20 0M15 43c10-12 20 12 30 0s20 12 30 0 20 12 30 0M49 22a12 12 0 0 1 24 0M61 5V1M45 9l-4-4M77 9l4-4" />
            </svg>
          </div>

          {/* Column 2: Explore experiences */}
          <div>
            <h3 className="font-heading mb-5 text-[15px] font-bold tracking-[0.01em] text-white">
              Explore experiences
            </h3>
            <nav className="flex flex-col" aria-label="Explore experiences">
              {categoriesToDisplay.map((cat, idx) => (
                <Link
                  key={`${cat.id}-${idx}`}
                  href={`/trips?typeId=${cat.id}`}
                  className="my-3 w-fit text-[14px] text-[#c3dad6] transition-colors hover:text-white hover:underline"
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Get to know us */}
          <div>
            <h3 className="font-heading mb-5 text-[15px] font-bold tracking-[0.01em] text-white">
              Get to know us
            </h3>
            <nav className="flex flex-col" aria-label="Get to know us">
              <Link
                href="/about"
                className="my-3 w-fit text-[14px] text-[#c3dad6] transition-colors hover:text-white hover:underline"
              >
                About us
              </Link>
              <Link
                href="/gallery"
                className="my-3 w-fit text-[14px] text-[#c3dad6] transition-colors hover:text-white hover:underline"
              >
                Photo gallery
              </Link>
              <Link
                href="/blogs"
                className="my-3 w-fit text-[14px] text-[#c3dad6] transition-colors hover:text-white hover:underline"
              >
                Travel journal
              </Link>
              <Link
                href="/faq"
                className="my-3 w-fit text-[14px] text-[#c3dad6] transition-colors hover:text-white hover:underline"
              >
                Frequently asked questions
              </Link>
            </nav>
          </div>

          {/* Column 4: Plan your visit */}
          <div>
            <h3 className="font-heading mb-5 text-[15px] font-bold tracking-[0.01em] text-white">
              Plan your visit
            </h3>
            <p className="mt-0 text-[15px] leading-[1.7] text-[#c3dad6]">
              Hurghada, Red Sea
              <br />
              Egypt
            </p>
            <div className="mt-5 flex flex-col">
              <Link
                href="/trips"
                className="my-3 w-fit text-[14px] text-[#c3dad6] transition-colors hover:text-white hover:underline"
              >
                Find a trip ↗
              </Link>
              <Link
                href="/faq"
                className="my-3 w-fit text-[14px] text-[#c3dad6] transition-colors hover:text-white hover:underline"
              >
                Booking information ↗
              </Link>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="my-3 w-fit text-[14px] text-[#c3dad6] transition-colors hover:text-white hover:underline cursor-pointer"
              >
                Back to top ↑
              </a>
            </div>
            <small className="mt-3.5 block text-xs text-[#a7c2be]">
              Contact &amp; social links to be connected before launch.
            </small>
          </div>
        </div>

        {/* Bottom Copyright Bar (.footbottom) */}
        <div className="mt-8 lg:mt-[50px] flex flex-col justify-between gap-4 border-t border-white/[0.25] pt-6 text-xs text-[#a7c2be] sm:flex-row">
          <span>
            © {new Date().getFullYear()} Red Sea Trails. All rights reserved.
          </span>
          <span>Made for curious travellers · Hurghada, Egypt</span>
        </div>
      </div>
    </footer>
  );
}
