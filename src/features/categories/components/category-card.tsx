"use client";

import Link from "next/link";
import { AppImage } from "@/src/shared/components/app-image";

import type { TripType } from "@/src/features/categories/types/trip-type";

interface CategoryCardProps {
  tripType: TripType;
  subtitle?: string;
}

export function CategoryCard({
  tripType,
  subtitle = "Explore trips",
}: CategoryCardProps) {
  return (
    <Link
      href={`/trips?typeId=${tripType.id}`}
      className="group relative block h-[215px] sm:h-[270px] lg:h-[330px] w-full overflow-hidden rounded-[15px] sm:rounded-[22px] bg-[#17676c] text-white isolate select-none"
    >
      <AppImage
        src={tripType.imageUrl}
        alt={tripType.name.trim()}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
      />

      {/* Bottom dark-teal gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-[#082c32]/85 via-[#082c32]/20 to-transparent"
      />

      {/* Bottom Text & Arrow Circle */}
      <div className="absolute bottom-[15px] left-3 right-3 sm:bottom-[25px] sm:left-[23px] sm:right-[20px] z-10 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-heading text-[17px] sm:text-[20px] lg:text-[25px] font-extrabold leading-[1.2] tracking-[-0.025em] text-white line-clamp-2">
            {tripType.name.trim()}
          </h3>
          <small className="mt-0.5 block text-[11px] sm:text-[13px] font-medium text-[#e2f4ef]">
            {subtitle}
          </small>
        </div>

        <span
          aria-hidden="true"
          className="grid size-[27px] sm:size-[40px] shrink-0 place-items-center rounded-full border border-white/55 bg-white/15 text-base sm:text-xl leading-none text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-white/25"
        >
          →
        </span>
      </div>
    </Link>
  );
}
