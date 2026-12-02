"use client";

import { Plus, Star, Quote } from "lucide-react";
import { useState } from "react";
import { usePublicReviewsQuery } from "../hooks";
import { SubmitReviewDialog } from "./submit-review-dialog";
import { useTranslations } from "next-intl";

export function ReviewsSection() {
  const t = useTranslations("Reviews");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const reviewsQuery = usePublicReviewsQuery({
    pageNumber: 1,
    pageSize: 3, // Show 3 latest reviews
  });

  const reviews = reviewsQuery.data?.data ?? [];

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function getRatingColor(rating: number) {
    if (rating >= 4.5) return "text-green-600";
    if (rating >= 3.5) return "text-yellow-600";
    return "text-orange-600";
  }

  return (
    <>
      <section className="reviews section bg-white" id="reviews">
        <div className="wrap">
          {/* Heading */}
          <div className="heading">
            <div>
              <div className="eyebrow">{t("eyebrow")}</div>
              <h2>{t("title")}</h2>
              <p className="sub">{t("subtitle")}</p>
            </div>
            <button
              onClick={() => setIsDialogOpen(true)}
              className="btn gold flex items-center gap-2"
              style={{ flex: "none" }}
            >
              <Plus className="h-5 w-5" />
              {t("shareButton")}
            </button>
          </div>

          {/* Reviews Grid */}
          {reviewsQuery.isLoading ? (
            <div className="reviewgrid">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="review animate-pulse border-[#dfe9e6]"
                >
                  <div className="h-10 w-10 rounded bg-gray-200"></div>
                  <div className="mt-4 h-6 w-3/4 rounded bg-gray-200"></div>
                  <div className="mt-3 h-20 rounded bg-gray-200"></div>
                  <div className="mt-4 h-4 w-1/2 rounded bg-gray-200"></div>
                </div>
              ))}
            </div>
          ) : reviews.length > 0 ? (
            <div className="reviewgrid">
              {reviews.map((review) => (
                <article key={review.id} className="review border-[#dfe9e6]">
                  <div className="quote" style={{ color: "#b4d3ce" }}>
                    "
                  </div>
                  <div className="mb-3 flex items-center gap-1.5">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rate
                            ? "fill-yellow-400 text-yellow-400"
                            : "fill-gray-200 text-gray-200"
                        }`}
                      />
                    ))}
                    <span
                      className={`ml-1 text-sm font-bold ${getRatingColor(review.rate)}`}
                    >
                      {review.rate.toFixed(1)}
                    </span>
                  </div>
                  <h3 style={{ color: "#123739" }}>
                    {review.firstName} {review.lastName}
                  </h3>
                  <p style={{ color: "#607476" }}>{review.comment}</p>
                  <small style={{ color: "#075c61" }}>
                    {formatDate(review.createdAt)}
                  </small>
                </article>
              ))}
            </div>
          ) : (
            <div className="reviewgrid">
              <article className="review border-[#dfe9e6]">
                <div className="quote" style={{ color: "#b4d3ce" }}>
                  "
                </div>
                <h3 style={{ color: "#123739" }}>Be the first</h3>
                <p style={{ color: "#607476" }}>
                  Share your experience with Red Sea Trails and help future
                  travellers discover their perfect adventure.
                </p>
                <small style={{ color: "#075c61" }}>
                  Your story matters
                </small>
              </article>
            </div>
          )}
        </div>
      </section>

      <SubmitReviewDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />
    </>
  );
}
