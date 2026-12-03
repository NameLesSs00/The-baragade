"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { Compass, Euro, HeartHandshake, ShieldCheck } from "lucide-react";
import { Link } from "@/src/i18n/navigation";

const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export function AboutPage() {
  const t = useTranslations("AboutPage");
  const ctaT = useTranslations("Cta");
  const storyFeatures = [
    {
      icon: Compass,
      title: t("company.features.localKnowledge.title"),
      description: t("company.features.localKnowledge.description"),
    },
    {
      icon: Euro,
      title: t("company.features.clearPrices.title"),
      description: t("company.features.clearPrices.description"),
    },
    {
      icon: ShieldCheck,
      title: t("company.features.easyPlanning.title"),
      description: t("company.features.easyPlanning.description"),
    },
    {
      icon: HeartHandshake,
      title: t("company.features.personalSupport.title"),
      description: t("company.features.personalSupport.description"),
    },
  ];

  return (
    <div className="bg-[#fdfcf9] text-[#123739]">
      {/* ─── 1. Full-Bleed Hero (matching Trips & Experiences heroes) ─── */}
      <section className="relative h-[380px] w-full overflow-hidden sm:h-[460px] lg:h-[520px]">
        <Image
          src="/AboutUs/about-hero.webp"
          alt={t("hero.imageAlt")}
          fill
          priority
          className="object-cover object-[right_75%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#063438]/85 via-[#063438]/55 to-[#063438]/20 sm:from-[#063438]/80 sm:via-[#063438]/45 sm:to-transparent" />

        <div className="absolute inset-0 mx-auto flex w-full max-w-[1392px] flex-col justify-center px-5 sm:px-8 lg:px-12">
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="show"
            className="max-w-[760px] text-left"
          >
            <motion.h1
              variants={heroItemVariants}
              className="font-heading text-2xl sm:text-4xl lg:text-[50px] font-extrabold leading-[1.15] text-white tracking-tight drop-shadow-sm"
            >
              {t("hero.title")}
            </motion.h1>

            <motion.p
              variants={heroItemVariants}
              className="mt-3.5 text-sm sm:text-base lg:text-lg font-normal leading-relaxed text-[#e2eeeb]/95 max-w-[620px]"
            >
              {t("hero.description")}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ─── 2. Breadcrumb + Our Story & Local Expertise Split ─── */}
      <section className="pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-[112px]">
        <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12">
          <nav
            aria-label={t("breadcrumb.ariaLabel")}
            className="mb-10 sm:mb-14 flex items-center justify-center text-xs sm:text-sm font-medium text-[#607476]"
          >
            <Link href="/" className="transition-colors hover:text-[#075c61]">
              {t("breadcrumb.home")}
            </Link>
            <span className="mx-2 text-[#aabeba]">/</span>
            <span className="font-semibold text-[#075c61]">
              {t("breadcrumb.about")}
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[85px]">
            {/* Left Asymmetric Photo */}
            <div className="relative h-[320px] sm:h-[400px] lg:h-[530px] w-full overflow-hidden rounded-[24px_65px_24px_24px] lg:rounded-[32px_90px_32px_32px] bg-[#16656b]">
              <Image
                src="/AboutUs/about-story.webp"
                alt={t("company.imageAlt")}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052e38]/45 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 text-[13px] font-medium text-white drop-shadow">
                {t("company.imageCaption")}
              </div>
            </div>

            {/* Right Copy + 2x2 Feature Grid */}
            <div>
              <div className="mb-4 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#075c61]">
                <span className="h-0.5 w-[17px] rounded-lg bg-[#efa153]" />
                <span>{t("company.title")}</span>
              </div>

              <h2 className="font-heading text-[clamp(32px,3.7vw,50px)] font-extrabold leading-[1.14] tracking-[-0.055em] text-[#123739]">
                {t("intro.title")}
              </h2>

              <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#607476]">
                {t("company.description.part1")}
              </p>
              <p className="mt-4 text-base sm:text-[17px] leading-[1.65] text-[#607476]">
                {t("company.description.part2")}
              </p>

              {/* 2x2 Feature Grid */}
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[27px]">
                {storyFeatures.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div key={feat.title} className="flex items-start gap-3.5">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e7f3f0] text-[#075c61]">
                        <Icon size={20} strokeWidth={2} />
                      </span>
                      <div>
                        <b className="block text-base font-bold text-[#123739]">
                          {feat.title}
                        </b>
                        <small className="text-sm text-[#607476]">
                          {feat.description}
                        </small>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. Mission & Vision Band (#f0f6f3) ─── */}
      <section className="bg-[#f0f6f3] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Mission Card */}
            <div className="rounded-[22px] border border-[#dfe9e6] bg-white p-7 sm:p-10">
              <div className="mb-3 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#075c61]">
                <span className="h-0.5 w-[17px] rounded-lg bg-[#efa153]" />
                <span>{t("mission.eyebrow")}</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-[32px] font-extrabold tracking-[-0.04em] text-[#123739]">
                {t("mission.title")}
              </h3>
              <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#607476]">
                {t("mission.description")}
              </p>
            </div>

            {/* Vision Card */}
            <div className="rounded-[22px] border border-[#dfe9e6] bg-white p-7 sm:p-10">
              <div className="mb-3 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#075c61]">
                <span className="h-0.5 w-[17px] rounded-lg bg-[#075c61]" />
                <span>{t("vision.eyebrow")}</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-[32px] font-extrabold tracking-[-0.04em] text-[#123739]">
                {t("vision.title")}
              </h3>
              <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#607476]">
                {t("vision.description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. Pre-Footer Teal CTA Banner ─── */}
      <section className="py-14 sm:py-16 pb-4">
        <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12">
          <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[28px] bg-[#075c61] px-6 py-9 text-white sm:px-12 sm:py-12 lg:flex-row lg:items-center">
            <div className="relative z-10">
              <h2 className="font-heading max-w-[650px] text-[clamp(28px,3vw,46px)] font-extrabold leading-[1.15] tracking-[-0.05em]">
                {ctaT("title")}
              </h2>
              <p className="mt-3 text-base text-[#c9e3df]">
                {ctaT("description")}
              </p>
            </div>

            <Link
              href="/trips"
              className="relative z-10 inline-flex min-h-[52px] shrink-0 items-center gap-3 rounded-full bg-[#efa153] px-[25px] py-[14px] text-[15px] font-bold text-[#123739] transition-all hover:bg-[#ffc080] hover:-translate-y-px"
            >
              <span>{ctaT("button")}</span>
              <span className="text-xl leading-none" aria-hidden="true">→</span>
            </Link>

            {/* Sailboat Sketch SVG */}
            <svg
              className="pointer-events-none absolute -bottom-7 right-0 lg:right-[225px] w-[240px] text-[#a6d8d1] opacity-20"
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
    </div>
  );
}
