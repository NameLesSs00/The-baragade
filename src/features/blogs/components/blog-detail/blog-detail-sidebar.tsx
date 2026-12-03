"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import type { Blog } from "@/src/features/admin/blogs/types";
import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getSiteSetting,
  getWhatsAppUrl,
} from "@/src/shared/config/site-settings";
import { TableOfContents } from "./table-of-contents";

interface BlogDetailSidebarProps {
  blog: Blog;
}

export function BlogDetailSidebar({ blog }: BlogDetailSidebarProps) {
  const [activeSection, setActiveSection] = useState<number | null>(null);
  const t = useTranslations("BlogDetail.cta");
  const settings = useSiteSettings();
  const whatsappHref = getWhatsAppUrl(
    getSiteSetting(settings, "site.contact.whatsappNumber"),
    `Hello! I am reading "${blog.title}" and would like to ask some questions.`,
  );

  useEffect(() => {
    function handleScroll() {
      const sections = document.querySelectorAll<HTMLElement>("[id^='section-']");
      const scrollPos = window.scrollY + 140;

      let current: number | null = null;
      sections.forEach((section) => {
        if (section.offsetTop <= scrollPos) {
          const id = section.id.replace("section-", "");
          current = Number(id);
        }
      });

      setActiveSection(current);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [blog.blogSections]);

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28 space-y-5">
        {/* Table of Contents */}
        <TableOfContents
          sections={blog.blogSections}
          activeSection={activeSection}
        />

        {/* Compact WhatsApp Consultation Card */}
        {whatsappHref ? (
          <div className="rounded-2xl border border-[#dfe9e6] bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#25D366]/15 text-[#25D366]">
              <WhatsAppIcon className="size-4.5" />
            </div>
            <h4 className="text-sm font-bold text-[var(--color-deep-ocean)]">
              {t("title")}
            </h4>
          </div>

          <p className="mb-4 text-xs leading-relaxed text-[var(--color-muted)]">
            {t("subtitle")}
          </p>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3.5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1ebe5d]"
          >
            <WhatsAppIcon className="size-4" />
            <span>{t("button")}</span>
          </a>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
