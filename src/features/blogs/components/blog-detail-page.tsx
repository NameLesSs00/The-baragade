"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useGetBlogQuery } from "@/src/features/blogs/api/get-blog";
import { useGetBlogsQuery } from "@/src/features/blogs/api/get-blogs";
import { BlogDetailHero } from "./blog-detail/blog-detail-hero";
import { BlogDetailContent } from "./blog-detail/blog-detail-content";
import { BlogDetailSidebar } from "./blog-detail/blog-detail-sidebar";
import { ReadingProgressBar } from "./blog-detail/reading-progress-bar";
import { BlogCard } from "./blog-card";
import { extractIdFromSlug, generateSlug } from "@/src/features/tours/utils/slugify";
import type { AppLocale } from "@/src/i18n/locales";
import type { Blog } from "@/src/features/admin/blogs/types";

interface BlogDetailPageProps {
  slug: string;
  initialBlog?: Blog | null;
  initialRecentBlogs?: Blog[];
}

function ScrollReveal({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

export function BlogDetailPage({
  slug,
  initialBlog,
  initialRecentBlogs,
}: BlogDetailPageProps) {
  const locale = useLocale() as AppLocale;
  const id = extractIdFromSlug(slug) ?? 0;
  const t = useTranslations("BlogDetail");

  const { data: blog, isLoading, error } = useGetBlogQuery(id);
  const { data: recentBlogs } = useGetBlogsQuery({ pageSize: 4, pageNumber: 1 });

  // Use pre-fetched server blog immediately for zero flicker
  const currentBlog = blog || initialBlog;
  const currentRecent = (recentBlogs || initialRecentBlogs || []).filter(
    (b) => b.id !== currentBlog?.id,
  );

  // Compute real reading time from word count (average reading speed: 200 wpm)
  const readingTimeMinutes = (() => {
    if (!currentBlog) return 3;
    const allText = `${currentBlog.content || ""} ${
      currentBlog.blogSections?.map((s) => `${s.title} ${s.content}`).join(" ") || ""
    }`;
    const wordCount = allText.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(wordCount / 200));
  })();

  useEffect(() => {
    if (currentBlog && currentBlog.title && id) {
      const expectedSlug = generateSlug(currentBlog.id, currentBlog.title);
      let decodedSlug = slug;
      try {
        decodedSlug = decodeURIComponent(slug);
      } catch {
        decodedSlug = slug;
      }
      if (decodedSlug !== expectedSlug) {
        const newUrl =
          window.location.pathname.replace(slug, encodeURIComponent(expectedSlug)) +
          window.location.search;
        window.history.replaceState(null, "", newUrl);
      }
    }
  }, [currentBlog, slug, id]);

  if (isLoading && !currentBlog) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#fdfcf9]">
        <div className="h-9 w-9 animate-spin rounded-full border-3 border-[var(--color-ocean)] border-t-transparent" />
      </div>
    );
  }

  if ((error || !currentBlog) && !isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#fdfcf9] px-4 text-center">
        <p className="mb-4 text-lg font-bold text-[var(--color-deep-ocean)]">
          {t("error.title")}
        </p>
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ocean)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[var(--color-ocean-hover)]"
        >
          &larr; {t("error.back")}
        </Link>
      </div>
    );
  }

  if (!currentBlog) return null;

  return (
    <div className="min-h-screen bg-[#fdfcf9] text-[var(--color-deep-ocean)] antialiased selection:bg-[var(--color-ocean)] selection:text-white">
      {/* Scroll Reading Progress Bar */}
      <ReadingProgressBar />

      {/* Clean Editorial Header */}
      <ScrollReveal>
        <BlogDetailHero
          title={currentBlog.title}
          imageUrl={currentBlog.imageUrl}
          readingTimeMinutes={readingTimeMinutes}
        />
      </ScrollReveal>

      {/* Main 2-Column Content Layout */}
      <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 xl:gap-16">
          <ScrollReveal>
            <BlogDetailContent blog={currentBlog} />
          </ScrollReveal>
          <BlogDetailSidebar blog={currentBlog} />
        </div>
      </main>

      {/* Bottom Related Stories (Up to 3 cards) */}
      {currentRecent.length > 0 && (
        <ScrollReveal>
          <section className="border-t border-[#dfe9e6] bg-[#f7f4ee] py-12 sm:py-16">
            <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
              <div className="mb-8 flex items-center justify-between gap-4">
                <h2 className="text-xl sm:text-2xl font-black text-[var(--color-deep-ocean)] tracking-tight">
                  {t("related.title")}
                </h2>

                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--color-ocean)] hover:text-[var(--color-ocean-hover)] hover:underline"
                >
                  <span>{t("related.viewAll")}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {currentRecent.slice(0, 3).map((item) => (
                  <BlogCard key={item.id} blog={item} />
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>
      )}
    </div>
  );
}
