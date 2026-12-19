import { Star, MessageSquare } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Review } from "@/src/features/tours/api/get-reviews";
import { AddReviewForm } from "./add-review-form";

interface TripReviewsProps {
  tripId: number;
  reviews: Review[];
}

export function TripReviews({ tripId, reviews }: TripReviewsProps) {
  const locale = useLocale();
  const t = useTranslations("TripsPage.single.reviews");
  const averageScore = reviews.length
    ? reviews.reduce((acc, r) => acc + r.rate, 0) / reviews.length
    : 0;

  const scoreCounts = [5, 4, 3, 2, 1].map((star) => {
    return reviews.filter((r) => r.rate === star).length;
  });

  return (
    <section className="rounded-3xl border border-[#dfe9e6] bg-white p-6 shadow-[0_4px_25px_rgba(6,62,66,0.04)] sm:p-8">
      <div className="mb-8 flex items-center gap-3 border-b border-[#dfe9e6] pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f6f3] text-[var(--color-ocean)]">
          <MessageSquare size={18} />
        </div>
        <div className="flex items-baseline gap-2">
          <h2 className="text-xl font-bold text-[var(--color-deep-ocean)] sm:text-2xl">
            {t("title")}
          </h2>
          <span className="text-sm font-semibold text-[var(--color-muted)]">
            ({reviews.length})
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
        {/* Left side: Overall Scorecard */}
        <div className="flex w-full shrink-0 flex-col gap-5 rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] p-6 sm:p-7 lg:w-[300px]">
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-black text-[var(--color-deep-ocean)]">
              {reviews.length > 0 ? averageScore.toFixed(1) : "0.0"}
            </span>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => {
                  const filledCount = reviews.length > 0 ? Math.round(averageScore) : 0;
                  return (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < filledCount
                          ? "fill-[var(--color-brand-orange)] text-[var(--color-brand-orange)]"
                          : "fill-slate-200 text-slate-200"
                      }
                    />
                  );
                })}
              </div>
              <span className="mt-1 text-xs font-semibold text-[var(--color-muted)]">
                {t("basedOn", { count: reviews.length })}
              </span>
            </div>
          </div>

          <div className="flex w-full flex-col gap-2.5 border-t border-[#dfe9e6] pt-2">
            {[5, 4, 3, 2, 1].map((star, index) => {
              const count = scoreCounts[index];
              const percentage = reviews.length
                ? (count / reviews.length) * 100
                : 0;

              return (
                <div key={star} className="flex items-center gap-3 text-xs font-medium text-[var(--color-muted)]">
                  <span className="w-3 shrink-0 text-right font-bold">{star}</span>
                  <Star size={13} className="shrink-0 fill-[var(--color-brand-orange)] text-[var(--color-brand-orange)]" />
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#dfe9e6]">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-[var(--color-ocean)] transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-6 shrink-0 text-right font-mono text-[var(--color-muted)]">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right side: Reviews List */}
        <div className="flex-1 space-y-4">
          {reviews.slice(0, 6).map((review) => {
            const initials = `${review.firstName?.[0] || ""}${review.lastName?.[0] || ""}`.toUpperCase() || "U";
            return (
              <div
                key={review.id}
                className="rounded-2xl border border-[#dfe9e6] bg-white p-5 shadow-xs transition-all hover:border-[#b4d3ce] sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0f6f3] font-bold text-[var(--color-ocean)]">
                      {initials}
                    </div>
                    <div>
                      <h4 className="font-bold text-[var(--color-deep-ocean)]">
                        {review.firstName} {review.lastName}
                      </h4>
                      <p className="text-xs text-[var(--color-muted)]">
                        {new Date(review.createdAt).toLocaleDateString(locale, {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className={
                          i < review.rate
                            ? "fill-[var(--color-brand-orange)] text-[var(--color-brand-orange)]"
                            : "fill-slate-200 text-slate-200"
                        }
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-[var(--color-muted)]">
                  {review.comment}
                </p>
              </div>
            );
          })}

          {reviews.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#b4d3ce] bg-[#f7fbfd] p-8 text-center text-[var(--color-muted)]">
              <p className="font-medium">{t("emptyTitle")}</p>
              <p className="mt-1 text-xs text-[var(--color-muted)]">{t("emptyDescription")}</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-10 border-t border-[#dfe9e6] pt-8">
        <AddReviewForm tripId={tripId} />
      </div>
    </section>
  );
}
