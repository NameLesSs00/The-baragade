"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Camera } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import { AppImage } from "@/src/shared/components/app-image";
import { useGalleryImagesQuery } from "@/src/features/gallery/api/get-gallery-images";

const JOURNAL_META = {
  chapter: "THE RED SEA",
  title: "Snippets of our tours",
  text: "Real moments captured across our Hurghada and Egypt excursions.",
};

const MAIN_IMAGE_SIZES = "(max-width: 768px) 100vw, 60vw";

export function HomeGallerySection() {
  const { data: galleryImages, isLoading } = useGalleryImagesQuery(undefined, 15);
  const t = useTranslations("Gallery");
  const [journalIndex, setJournalIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const images = galleryImages ?? [];
  const total = images.length;

  useEffect(() => {
    if (modalIndex === null || total === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalIndex(null);
      if (e.key === "ArrowLeft") {
        setModalIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
      }
      if (e.key === "ArrowRight") {
        setModalIndex((prev) => (prev === null ? null : (prev + 1) % total));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalIndex, total]);

  const safeIndex = total > 0 ? journalIndex % total : 0;
  const prevIndex = total > 0 ? (safeIndex - 1 + total) % total : 0;
  const nextIndex = total > 0 ? (safeIndex + 1) % total : 0;
  const desktopCards =
    total > 2
      ? [
          { image: images[prevIndex], position: "previous" as const },
          { image: images[safeIndex], position: "active" as const },
          { image: images[nextIndex], position: "next" as const },
        ]
      : total === 2
        ? [
            { image: images[safeIndex], position: "active" as const },
            { image: images[nextIndex], position: "next" as const },
          ]
        : total === 1
          ? [{ image: images[safeIndex], position: "active" as const }]
          : [];
  const preloadIndices =
    total > 1
      ? Array.from(
          new Set([
            prevIndex,
            nextIndex,
            (safeIndex - 2 + total) % total,
            (safeIndex + 2) % total,
          ]),
        ).filter((index) => index !== safeIndex)
      : [];
  const desktopCardVariants = {
    enter: (direction: number) => ({
      opacity: 0,
      x: direction * 28,
      scale: 0.96,
    }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (direction: number) => ({
      opacity: 0,
      x: direction * -24,
      scale: 0.96,
    }),
  };
  const slideVariants = {
    enter: (direction: number) => ({
      opacity: 0,
      x: direction * 38,
      scale: 0.88,
    }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (direction: number) => ({
      opacity: 0,
      x: direction * -38,
      scale: 0.88,
    }),
  };

  const stepJournal = (delta: number) => {
    if (total === 0) return;
    setSlideDirection(delta > 0 ? 1 : -1);
    setJournalIndex((prev) => (prev + delta + total) % total);
  };

  const formatNum = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      id="gallery"
      aria-labelledby="journal-title"
      className="relative overflow-hidden bg-[#f6f2e9] py-[64px] sm:py-[76px] lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1392px] px-[18px] sm:px-[30px] lg:px-12">
        {/* Heading Row (.journal-heading) */}
        <div className="mb-[30px] md:mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end lg:gap-12">
          <div>
            <div className="mb-[15px] flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#075c61]">
              <span className="h-0.5 w-[17px] rounded-lg bg-[#efa153]" />
              <span>{t("eyebrow")}</span>
            </div>

            <h2
              id="journal-title"
              className="font-heading max-w-[760px] text-[clamp(38px,8.5vw,58px)] sm:text-[clamp(40px,5.8vw,64px)] lg:text-[clamp(42px,5vw,72px)] font-extrabold leading-[1.06] tracking-[-0.065em] text-[#123739]"
            >
              {t("titlePrefix")}
              <br className="hidden sm:inline" />{" "}
              <em className="relative inline-block whitespace-nowrap not-italic text-[#075c61]">
                {t("titleHighlight")}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[7px] left-[1%] right-[1%] h-[9px] -rotate-2 rounded-[50%] border-t-[3px] border-[#efa153]"
                />
              </em>
            </h2>
          </div>

          {/* Intro + Wave Doodle (.journal-intro) */}
          <div className="max-w-[440px] md:max-w-[330px] pb-1.5 text-base leading-[1.8] text-[#607476]">
            <svg
              className="mb-3 hidden h-[44px] w-[86px] text-[#075c61] opacity-60 md:block"
              viewBox="0 0 86 44"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 24C14 12 21 31 33 19S52 12 60 19 73 25 83 11M11 36C23 25 31 41 44 30S62 27 72 31"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <p>{t("subtitle")}</p>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_2.5fr_1fr] md:gap-6">
            <div className="hidden aspect-[0.79] animate-pulse rounded-[16px] bg-[#e7e2d6] md:block" />
            <div className="aspect-[1.24] md:aspect-[1.39] animate-pulse rounded-[19px] md:rounded-[24px] bg-[#e7e2d6]" />
            <div className="hidden aspect-[0.79] animate-pulse rounded-[16px] bg-[#e7e2d6] md:block" />
          </div>
        )}

        {/* Empty State */}
        {!isLoading && total === 0 && (
          <div className="mx-auto flex max-w-[540px] flex-col items-center rounded-[22px] border border-[#dfe9e6] bg-white px-6 py-14 text-center shadow-[0_12px_36px_rgba(6,62,66,0.05)]">
            <span className="mb-4 grid size-14 place-items-center rounded-full bg-[#f0f6f3] text-[#075c61]">
              <Camera size={26} strokeWidth={1.9} />
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#123739]">
              There are no current images
            </h3>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#607476]">
              New photos from our Hurghada and Red Sea excursions will appear here soon.
            </p>
            <Link
              href="/trips"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#075c61] px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#08484d] hover:-translate-y-px"
            >
              <span>Explore our tours</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}

        {/* 3-Card Editorial Stage (.journal-stage) */}
        {!isLoading && total > 0 && (
          <>
            <div
              className="hidden items-center gap-4 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)_minmax(0,1fr)] lg:gap-6"
              aria-label="Travel photo journal"
            >
              <AnimatePresence
                initial={false}
                mode="popLayout"
                custom={slideDirection}
              >
                {desktopCards.map(({ image, position }) => {
                  const isActive = position === "active";
                  const columnClass =
                    position === "previous"
                      ? "md:col-start-1"
                      : position === "active"
                        ? "md:col-start-2"
                        : "md:col-start-3";

                  return (
                    <motion.button
                      key={image.id}
                      type="button"
                      custom={slideDirection}
                      layout={!shouldReduceMotion}
                      variants={desktopCardVariants}
                      initial={shouldReduceMotion ? false : "enter"}
                      animate="center"
                      exit={shouldReduceMotion ? undefined : "exit"}
                      transition={{
                        layout: {
                          type: "spring",
                          stiffness: 90,
                          damping: 22,
                          mass: 0.85,
                        },
                        x: {
                          type: "spring",
                          stiffness: 110,
                          damping: 24,
                        },
                        scale: {
                          type: "spring",
                          stiffness: 110,
                          damping: 24,
                        },
                        opacity: {
                          duration: shouldReduceMotion ? 0 : 0.24,
                          ease: "easeOut",
                        },
                      }}
                      onClick={() =>
                        isActive
                          ? setModalIndex(safeIndex)
                          : stepJournal(position === "previous" ? -1 : 1)
                      }
                      aria-label={
                        isActive
                          ? "View full image"
                          : position === "previous"
                            ? "Previous photograph"
                            : "Next photograph"
                      }
                      className={[
                        "group relative w-full overflow-hidden bg-[#c2d8d0] text-left isolate cursor-pointer",
                        isActive
                          ? "aspect-[1.39] rounded-[24px] shadow-[0_12px_28px_rgba(22,60,56,0.12)]"
                          : "hidden aspect-[0.7] rounded-[16px] transition-transform duration-200 hover:-translate-y-0.5 md:block lg:aspect-[0.79]",
                        columnClass,
                      ].join(" ")}
                    >
                      <motion.div
                        layout={!shouldReduceMotion}
                        transition={{
                          layout: {
                            type: "spring",
                            stiffness: 90,
                            damping: 22,
                            mass: 0.85,
                          },
                        }}
                        className="absolute inset-0"
                      >
                        <AppImage
                          src={image.imageUrl}
                          alt={isActive ? JOURNAL_META.title : ""}
                          fill
                          sizes={isActive ? MAIN_IMAGE_SIZES : "(max-width: 1024px) 20vw, 260px"}
                          className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.035]"
                        />
                      </motion.div>
                      {isActive ? (
                        <>
                          <span className="absolute left-[22px] top-[22px] z-10 rounded-full bg-[#fdfcf9] px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#075c61]">
                            Featured moment
                          </span>
                          <span
                            aria-hidden="true"
                            className="absolute bottom-[22px] right-[22px] z-10 grid size-[48px] place-items-center rounded-full bg-white/95 text-[25px] leading-none text-[#075c61] transition-transform duration-200 group-hover:scale-105"
                          >
                            ↗
                          </span>
                        </>
                      ) : (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#063e42]/55"
                          />
                          <span className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-2 text-xs font-bold text-white lg:text-sm">
                            <span>{position === "previous" ? "Previous" : "Next"}</span>
                            <span className="text-lg leading-none" aria-hidden="true">
                              {position === "previous" ? "←" : "→"}
                            </span>
                          </span>
                        </>
                      )}
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setModalIndex(safeIndex)}
              aria-label="View full image"
              className="group relative aspect-[1.24] w-full overflow-hidden rounded-[19px] bg-[#c2d8d0] text-left shadow-[0_12px_28px_rgba(22,60,56,0.12)] isolate cursor-pointer md:hidden"
            >
              <div className="absolute inset-0">
                <AnimatePresence initial={false} custom={slideDirection}>
                  <motion.div
                    key={images[safeIndex].id}
                    custom={slideDirection}
                    variants={slideVariants}
                    initial={shouldReduceMotion ? false : "enter"}
                    animate="center"
                    exit={shouldReduceMotion ? undefined : "exit"}
                    transition={{
                      type: "spring",
                      stiffness: 95,
                      damping: 22,
                      mass: 0.85,
                      opacity: {
                        duration: shouldReduceMotion ? 0 : 0.22,
                        ease: "easeOut",
                      },
                    }}
                    className="absolute inset-0"
                  >
                    <AppImage
                      src={images[safeIndex].imageUrl}
                      alt={JOURNAL_META.title}
                      fill
                      sizes={MAIN_IMAGE_SIZES}
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.035]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-[#fdfcf9] px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#075c61] md:left-[22px] md:top-[22px] md:text-[11px]">
                Featured moment
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-3.5 right-3.5 z-10 grid size-[42px] place-items-center rounded-full bg-white/95 text-[22px] leading-none text-[#075c61] transition-transform duration-200 group-hover:scale-105 md:bottom-[22px] md:right-[22px] md:size-[48px] md:text-[25px]"
              >
                ↗
              </span>
            </button>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 size-px overflow-hidden opacity-0"
            >
              {preloadIndices.map((index) => (
                <span key={images[index].id} className="relative block size-px">
                  <AppImage
                    src={images[index].imageUrl}
                    alt=""
                    fill
                    sizes="1px"
                    loading="eager"
                  />
                </span>
              ))}
            </div>

            {/* Bottom Controls & Counter Bar (.journal-bottom) */}
            <div className="mt-[22px] md:mt-8 grid grid-cols-[1fr_auto] items-center gap-4 border-t border-[#d6ded6] pt-5 md:grid-cols-[1fr_2.5fr_1fr] md:gap-6 md:pt-[26px]">
              {/* Counter */}
              <div className="col-span-2 md:col-span-1 flex items-center gap-3 text-sm text-[#607476] tabular-nums">
                <span className="font-heading text-[28px] md:text-[36px] font-extrabold leading-none tracking-[-0.07em] text-[#075c61]">
                  {formatNum(safeIndex + 1)}
                </span>
                <span className="block h-px w-full max-w-[35px] md:max-w-[62px] bg-[#aabeba]" />
                <span>{formatNum(total)}</span>
              </div>

              {/* Caption */}
              <div aria-live="polite" aria-atomic="true">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#075c61]">
                  {JOURNAL_META.chapter}
                </span>
                <h3 className="font-heading my-1 text-[23px] md:text-[27px] font-extrabold leading-[1.2] text-[#123739]">
                  {JOURNAL_META.title}
                </h3>
                <p className="text-sm text-[#607476]">{JOURNAL_META.text}</p>
              </div>

              {/* Actions & Arrows */}
              <div className="flex flex-col items-end gap-2.5 md:gap-3">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setModalIndex(safeIndex)}
                    className="whitespace-nowrap bg-transparent py-1 text-[11px] md:text-[13px] font-bold text-[#075c61] hover:underline cursor-pointer"
                  >
                    View full image <span className="ml-1" aria-hidden="true">↗</span>
                  </button>
                  <Link
                    href="/gallery"
                    className="hidden sm:inline-block whitespace-nowrap py-1 text-[13px] font-bold text-[#607476] hover:text-[#075c61] hover:underline"
                  >
                    All photos →
                  </Link>
                </div>

                {total > 1 && (
                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      aria-label="Previous photograph"
                      onClick={() => stepJournal(-1)}
                      className="grid size-[44px] md:size-[48px] place-items-center rounded-full border border-[#afc0b9] bg-transparent text-[#075c61] transition-colors hover:border-[#063e42] hover:bg-[#063e42] hover:text-white cursor-pointer"
                    >
                      <svg viewBox="0 0 24 24" width="23" height="23" fill="none" aria-hidden="true">
                        <path
                          d="M19 12H5m6 6-6-6 6-6"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <button
                      type="button"
                      aria-label="Next photograph"
                      onClick={() => stepJournal(1)}
                      className="grid size-[44px] md:size-[48px] place-items-center rounded-full border border-[#075c61] bg-[#075c61] text-white transition-colors hover:border-[#063e42] hover:bg-[#063e42] cursor-pointer"
                    >
                      <svg viewBox="0 0 24 24" width="23" height="23" fill="none" aria-hidden="true">
                        <path
                          d="M5 12h14m-6-6 6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* V3 Modal Dialog */}
      {modalIndex !== null && total > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tour information"
          onClick={() => setModalIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03292d]/80 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[570px] overflow-auto rounded-[16px] bg-white text-[#123739] shadow-[0_20px_80px_rgba(0,0,0,0.33)]"
          >
            <button
              type="button"
              aria-label="Close dialog"
              onClick={() => setModalIndex(null)}
              className="absolute right-3 top-3 z-10 grid size-[42px] place-items-center rounded-full border border-[#dfe9e6] bg-white text-[22px] leading-none text-[#123739] transition hover:bg-[#f0f6f3] cursor-pointer"
            >
              ×
            </button>

            <div className="relative h-[min(55vh,420px)] w-full bg-[#c2d8d0]">
              <AppImage
                src={images[modalIndex].imageUrl}
                alt={JOURNAL_META.title}
                fill
                sizes="570px"
                className="object-cover"
              />
            </div>

            <div className="p-7">
              <h2 className="font-heading mb-5 text-[30px] font-extrabold leading-[1.16] tracking-[-0.045em] text-[#123739]">
                {JOURNAL_META.title}
              </h2>

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setModalIndex((modalIndex - 1 + total) % total)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#bccdcb] bg-transparent px-[18px] py-[11px] text-sm font-bold text-[#075c61] transition-colors hover:bg-[#edf6f4] cursor-pointer"
                >
                  ← Previous
                </button>

                <span className="text-sm font-medium text-[#607476] tabular-nums">
                  {modalIndex + 1} / {total}
                </span>

                <button
                  type="button"
                  onClick={() => setModalIndex((modalIndex + 1) % total)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#075c61] px-[18px] py-[11px] text-sm font-bold text-white transition-colors hover:bg-[#08484d] cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
