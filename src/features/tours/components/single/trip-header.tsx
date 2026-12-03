import { ChevronRight, ArrowLeft, Home } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/src/i18n/navigation";

interface TripHeaderProps {
  tripName: string;
  destinationName?: string;
}

export function TripHeader({ tripName, destinationName = "Hurghada" }: TripHeaderProps) {
  const t = useTranslations("TripsPage.single.header");

  return (
    <nav className="sticky top-0 z-30 border-b border-[#dfe9e6] bg-white/85 py-3.5 shadow-sm backdrop-blur-md transition-all" aria-label={t("ariaLabel")}>
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Breadcrumbs */}
        <div className="flex items-center gap-2 overflow-x-auto py-0.5 text-xs font-medium text-[var(--color-muted)] no-scrollbar sm:text-sm">
          <Link
            href="/"
            className="flex items-center gap-1.5 transition-colors hover:text-[var(--color-ocean)]"
          >
            <Home size={14} className="text-[#8ba9a5]" />
            <span>{t("home")}</span>
          </Link>
          
          <ChevronRight size={14} className="shrink-0 text-[#b4d3ce]" />
          
          <Link
            href="/trips"
            className="transition-colors hover:text-[var(--color-ocean)]"
          >
            {t("tours")}
          </Link>
          
          <ChevronRight size={14} className="shrink-0 text-[#b4d3ce]" />

          <Link
            href={`/trips?destination=${encodeURIComponent(destinationName.toLowerCase())}`}
            className="whitespace-nowrap transition-colors hover:text-[var(--color-ocean)]"
          >
            {destinationName}
          </Link>

          <ChevronRight size={14} className="shrink-0 text-[#b4d3ce]" />

          <span className="line-clamp-1 max-w-[200px] font-semibold text-[var(--color-deep-ocean)] sm:max-w-[320px] md:max-w-none">
            {tripName}
          </span>
        </div>

        {/* Right: Quick Back Link */}
        <Link
          href="/trips"
          className="hidden shrink-0 items-center gap-2 rounded-full border border-[#dfe9e6] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--color-deep-ocean)] shadow-sm transition-all hover:border-[var(--color-ocean)] hover:bg-[#f0f6f3] hover:text-[var(--color-ocean)] sm:inline-flex"
        >
          <ArrowLeft size={14} />
          <span>{t("backToTours")}</span>
        </Link>
      </div>
    </nav>
  );
}
