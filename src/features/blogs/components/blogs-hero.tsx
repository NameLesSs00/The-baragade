"use client";

import Image from "next/image";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export function BlogsHero() {
  const t = useTranslations("BlogsPage.hero");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative h-[380px] w-full overflow-hidden sm:h-[460px] lg:h-[520px]">
      <Image
        src="/Blogs/blogs-hero.webp"
        alt={t("imageAlt")}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      {/* Directional deep-teal gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#063438]/85 via-[#063438]/55 to-[#063438]/20 sm:from-[#063438]/80 sm:via-[#063438]/45 sm:to-transparent" />

      <div className="absolute inset-0 mx-auto flex w-full max-w-[1392px] flex-col justify-center px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="show"
          className="max-w-[760px] text-left"
        >
          <motion.div
            variants={itemVariants}
            className="mb-3 flex items-center gap-2.5"
          >
            <span className="inline-block h-0.5 w-4 rounded-full bg-[#efa153]" />
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#efa153]">
              The local travel journal
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-heading text-2xl sm:text-4xl lg:text-[50px] font-extrabold leading-[1.15] text-white tracking-tight drop-shadow-sm"
          >
            {t("title")}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-3.5 text-sm sm:text-base lg:text-lg font-normal leading-relaxed text-[#e2eeeb]/95 max-w-[620px]"
          >
            {t("subtitle")}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
