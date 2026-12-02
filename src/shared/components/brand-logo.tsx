import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/src/shared/config/site-config";

interface BrandLogoProps {
  variant?: "light" | "dark";
  href?: string;
}

/**
 * Zabargad / Zabaragedae emblem + editorial wordmark.
 */
export function BrandLogo({ variant = "light", href = "/" }: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 whitespace-nowrap transition-transform hover:scale-[1.01] active:scale-98"
      aria-label={`${SITE.brand.name} — ${SITE.brand.tagline}`}
    >
      <Image
        src="/logo-emblem.png"
        alt={SITE.brand.name}
        width={64}
        height={64}
        priority
        unoptimized
        className="size-13 sm:size-[58px] lg:size-[62px] shrink-0 object-contain"
      />

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[22px] sm:text-[25px] font-extrabold tracking-[-0.055em] ${
            isDark ? "text-white" : "text-[#123739]"
          }`}
        >
          {SITE.brand.name}
        </span>
        <span
          className={`mt-1 text-[9.5px] font-bold uppercase tracking-[0.24em] ${
            isDark ? "text-[#b6d0ca]" : "text-[#607476]"
          }`}
        >
          {SITE.brand.tagline}
        </span>
      </span>
    </Link>
  );
}
