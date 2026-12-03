"use client";

import { Maximize2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { AppImage } from "@/src/shared/components/app-image";
import type { GalleryImage } from "@/src/features/gallery/types/gallery";
import { useSiteSetting } from "@/src/shared/components/site-settings-provider";

interface GalleryCardProps {
  image: GalleryImage;
  onExpand: (image: GalleryImage) => void;
}

export function GalleryCard({ image, onExpand }: GalleryCardProps) {
  const t = useTranslations("GalleryPage.card");
  const brandName = useSiteSetting("site.brand.name");

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={t("viewPhotoMoment", { id: image.id })}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onExpand(image);
        }
      }}
      onClick={() => onExpand(image)}
      className="group relative cursor-pointer overflow-hidden rounded-[22px] border border-[#dfe9e6] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#b4c6c0] hover:shadow-[0_14px_34px_rgba(6,62,66,0.12)]"
    >
      {/* Image Canvas */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#c2d8d0]">
        <AppImage
          src={image.imageUrl}
          alt={
            brandName
              ? t("imageAlt", { brand: brandName, id: image.id })
              : t("viewPhotoMoment", { id: image.id })
          }
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Deep Teal Gradient Scrim on Hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#063e42]/80 via-[#063e42]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Floating Expand Icon Top Right */}
        <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 flex size-10 items-center justify-center rounded-full bg-[#fdfcf9] text-[#075c61] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#075c61] group-hover:text-white">
          <Maximize2 size={17} strokeWidth={2.2} />
        </div>

        {/* Minimal Enlarge Pill Bottom Left */}
        <div className="absolute bottom-4 left-4 hidden translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:block">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdfcf9]/95 px-3.5 py-1.5 text-xs font-bold text-[#075c61] shadow-sm">
            <span>{t("viewFullPhoto")} ↗</span>
          </span>
        </div>
      </div>
    </div>
  );
}
