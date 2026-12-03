import { Sparkles, Check } from "lucide-react";
import { useTranslations } from "next-intl";

interface TripHighlightsProps {
  highlights: string[];
}

export function TripHighlights({ highlights }: TripHighlightsProps) {
  const t = useTranslations("TripsPage.single");
  const parsedHighlights = highlights
    .flatMap((item) => item.split("•"))
    .map((item) => item.trim())
    .filter(Boolean);

  if (!parsedHighlights.length) return null;

  return (
    <section className="rounded-3xl border border-[#dfe9e6] bg-white p-6 shadow-[0_4px_25px_rgba(6,62,66,0.04)] sm:p-8">
      <div className="mb-6 flex items-center gap-3 border-b border-[#dfe9e6] pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff4e4] text-[#a86300]">
          <Sparkles size={18} />
        </div>
        <h2 className="text-xl font-bold text-[var(--color-deep-ocean)] sm:text-2xl">
          {t("highlightsTitle")}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
        {parsedHighlights.map((highlight, index) => (
          <div
            key={index}
            className="flex items-start gap-3 rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] p-4 transition-all hover:bg-[#f0f6f3]"
          >
            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-ocean)] text-white shadow-sm">
              <Check size={13} strokeWidth={3} />
            </div>
            <span className="text-sm font-medium leading-relaxed text-[var(--color-deep-ocean)]">
              {highlight}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
