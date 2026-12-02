"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

import { AppImage } from "@/src/shared/components/app-image";
import { generateSlug } from "@/src/features/tours/utils/slugify";
import type { Blog } from "@/src/features/admin/blogs/types";

interface HomeBlogCardProps {
  blog: Blog;
  fallbackDate?: string;
}

export function HomeBlogCard({ blog }: HomeBlogCardProps) {
  const t = useTranslations("Blogs");

  const cleanSnippet = (blog.content || blog.title || "")
    .replace(/<[^>]*>?/gm, "")
    .replace(/[#*_`~>[\]]/g, "")
    .trim();

  const category = blog.blogSections?.[0]?.title || "Travel guide";
  const blogUrl = `/blogs/${generateSlug(blog.id, blog.title)}`;

  return (
    <Link href={blogUrl} className="group block h-full">
      <article className="article flex h-full flex-col overflow-hidden rounded-[22px] border border-[#dfe9e6] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(6,62,66,0.07)]">
        {/* Blog Image - Fixed 255px height */}
        <div className="relative h-[255px] w-full shrink-0 overflow-hidden bg-[#c6dfd9]">
          <AppImage
            src={blog.imageUrl}
            alt={blog.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content Body */}
        <div className="articlebody flex flex-1 flex-col p-[27px]">
          <small className="mb-[10px] text-xs font-bold uppercase tracking-[0.1em] text-[#075c61]">
            {category}
          </small>

          <h3 className="my-[10px] font-heading text-2xl font-extrabold leading-tight text-[#142f33] transition-colors group-hover:text-[#075c61]">
            {blog.title}
          </h3>

          <p className="mb-[18px] line-clamp-3 text-[15px] leading-relaxed text-[#5a6e70]">
            {cleanSnippet || t("defaultDescription")}
          </p>

          <span className="textlink mt-auto inline-flex items-center gap-2 font-bold text-[#075c61] transition-colors group-hover:text-[#08484d]">
            <span>{t("readMore")}</span>
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </article>
    </Link>
  );
}
