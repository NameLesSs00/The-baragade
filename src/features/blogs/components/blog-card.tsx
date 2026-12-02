"use client";

import Image from "next/image";
import Link from "next/link";
import { AppImage } from "@/src/shared/components/app-image";
import { useLocale, useTranslations } from "next-intl";
import { generateSlug } from "@/src/features/tours/utils/slugify";
import type { Blog } from "@/src/features/admin/blogs/types";

interface BlogCardProps {
  blog: Blog;
  fallbackDate?: string;
}

export function BlogCard({ blog, fallbackDate }: BlogCardProps) {
  const locale = useLocale();
  const t = useTranslations("Blogs");

  // Clean description snippet of markdown / HTML tags
  const cleanSnippet = (blog.content || blog.title || "")
    .replace(/<[^>]*>?/gm, "")
    .replace(/[#*_`~>[\]]/g, "")
    .trim();

  // Extract category or use default
  const category = blog.blogSections?.[0]?.title || "Travel guide";

  const slug = generateSlug(blog.id, blog.title);

  return (
    <Link href={`/blogs/${slug}`} className="block">
      <article className="article flex h-full flex-col overflow-hidden rounded-[22px] bg-white">
        {/* Blog Image - Fixed 255px height */}
        <div className="relative h-[255px] w-full shrink-0 overflow-hidden bg-[#c6dfd9]">
          <AppImage
            src={blog.imageUrl}
            alt={blog.title}
            fill
            fallbackLogoClassName="!h-auto !w-[65%] !max-h-none !max-w-[260px]"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center"
          />
        </div>

        {/* Content Body */}
        <div className="articlebody flex flex-1 flex-col p-[27px]">
          {/* Category Tag */}
          <small className="mb-[10px] text-xs font-bold uppercase tracking-[0.1em] text-[#075c61]">
            {category}
          </small>

          {/* Title */}
          <h3 className="my-[10px] font-heading text-2xl font-extrabold leading-tight text-[#142f33]">
            {blog.title}
          </h3>

          {/* Description snippet */}
          <p className="mb-[18px] line-clamp-3 text-[15px] leading-relaxed text-[#5a6e70]">
            {cleanSnippet || t("defaultDescription")}
          </p>

          {/* Read Article Cue */}
          <span className="mt-auto inline-flex items-center gap-2 font-bold text-[#075c61] transition-colors hover:text-[#08484d]">
            <span>{t("readMore")}</span>
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </article>
    </Link>
  );
}
