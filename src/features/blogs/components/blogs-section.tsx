"use client";

import { useTranslations } from "next-intl";
import { useGetBlogsQuery } from "@/src/features/blogs/api/get-blogs";
import { HomeBlogCard } from "./home-blog-card";

function BlogsSkeleton() {
  return (
    <div className="bloggrid grid grid-cols-1 gap-[22px] sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="h-[400px] animate-pulse overflow-hidden rounded-[22px] bg-white"
        >
          <div className="h-[255px] w-full bg-gray-200" />
          <div className="p-[27px]">
            <div className="mb-3 h-3 w-20 rounded bg-gray-200" />
            <div className="mb-3 h-6 w-full rounded bg-gray-200" />
            <div className="mb-2 h-4 w-full rounded bg-gray-200" />
            <div className="h-4 w-3/4 rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function BlogsSection() {
  const { data: blogs, isLoading, error } = useGetBlogsQuery({
    pageSize: 3,
    pageNumber: 1,
  });
  const t = useTranslations("Blogs");
  
  const displayedBlogs = blogs?.slice(0, 3) || [];

  return (
    <section id="blog" className="section bg-[#f7faf9] py-16 sm:py-20 lg:py-[94px]">
      <div className="mx-auto w-full max-w-[1320px] px-[18px] sm:px-[30px] lg:px-10">
        
        {/* Header */}
        <div className="heading mb-[35px]">
          <div>
            <div className="eyebrow mb-[15px] flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.19em] text-[#075c61]">
              <span className="h-0.5 w-6 bg-[#efa153]" />
              <span>{t("eyebrow")}</span>
            </div>
            
            <h2 className="font-heading text-[clamp(32px,3.3vw,48px)] font-extrabold leading-[1.16] tracking-[-0.045em] text-[#142f33]">
              {t("title")}
            </h2>
            
            <p className="sub mt-[15px] max-w-[620px] text-[17px] leading-[1.6] text-[#5a6e70]">
              {t("subtitle")}
            </p>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && <BlogsSkeleton />}

        {/* Empty State */}
        {!isLoading && error && (
          <div className="flex flex-col items-center justify-center py-14 text-center" role="alert">
            <p className="text-base text-[#5a6e70]">{t("error")}</p>
          </div>
        )}

        {!isLoading && !error && displayedBlogs.length === 0 && (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <p className="text-base text-[#5a6e70]">{t("empty")}</p>
          </div>
        )}

        {/* Blog Grid */}
        {!isLoading && displayedBlogs.length > 0 && (
          <div className="bloggrid grid grid-cols-1 gap-[22px] sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {displayedBlogs.map((blog) => (
              <HomeBlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
        
      </div>
    </section>
  );
}
