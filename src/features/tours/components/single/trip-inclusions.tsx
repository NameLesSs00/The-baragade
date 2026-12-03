import { Check, X, CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";

interface TripInclusionsProps {
  includes: string[];
  excludes: string[];
}

export function TripInclusions({ includes, excludes }: TripInclusionsProps) {
  const t = useTranslations("TripsPage.single.inclusions");
  const parsedIncludes = includes
    .flatMap((item) => item.split("•"))
    .map((item) => item.trim())
    .filter(Boolean);

  const parsedExcludes = excludes
    .flatMap((item) => item.split("•"))
    .map((item) => item.trim())
    .filter(Boolean);

  if (!parsedIncludes.length && !parsedExcludes.length) return null;

  return (
    <section className="rounded-3xl border border-[#dfe9e6] bg-white p-6 shadow-[0_4px_25px_rgba(6,62,66,0.04)] sm:p-8">
      <div className="mb-6 flex items-center gap-3 border-b border-[#dfe9e6] pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f6f3] text-[var(--color-ocean)]">
          <CheckCircle2 size={18} />
        </div>
        <h2 className="text-xl font-bold text-[var(--color-deep-ocean)] sm:text-2xl">
          {t("title")}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Included Column */}
        {parsedIncludes.length > 0 && (
          <div className="rounded-2xl border border-emerald-100/80 bg-emerald-50/40 p-5 sm:p-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-100/70 px-3.5 py-1 text-xs font-bold text-emerald-800">
              <Check size={14} strokeWidth={2.5} />
              <span>{t("included")}</span>
            </div>
            <ul className="flex flex-col gap-3">
              {parsedIncludes.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xs">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span className="text-sm font-medium leading-relaxed text-[var(--color-deep-ocean)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Excluded Column */}
        {parsedExcludes.length > 0 && (
          <div className="rounded-2xl border border-rose-100/80 bg-rose-50/30 p-5 sm:p-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-rose-100/70 px-3.5 py-1 text-xs font-bold text-rose-800">
              <X size={14} strokeWidth={2.5} />
              <span>{t("notIncluded")}</span>
            </div>
            <ul className="flex flex-col gap-3">
              {parsedExcludes.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-500">
                    <X size={13} strokeWidth={2.5} />
                  </div>
                  <span className="text-sm font-medium leading-relaxed text-[var(--color-muted)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
