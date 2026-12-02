"use client";

import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Star,
  TrendingUp,
} from "lucide-react";
import { useMemo, useState } from "react";
import { ReviewsProjectTable } from "./components/reviews-project-table";
import { ReviewsProjectFilters } from "./components/reviews-project-filters";
import {
  useReviewsProjectQuery,
  useDeleteReviewProjectMutation,
} from "./hooks";

const pageSizes = [10, 20, 50];

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminReviewsProjectPage() {
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rating, setRating] = useState<number | undefined>(undefined);
  const [search, setSearch] = useState("");

  const reviewsQuery = useReviewsProjectQuery({
    pageNumber,
    pageSize,
    rating,
    search,
  });

  const deleteMutation = useDeleteReviewProjectMutation();

  const reviews = reviewsQuery.data?.data ?? [];
  const hasNextPage = reviews.length >= pageSize;

  const queryError = useMemo(
    () =>
      reviewsQuery.error
        ? getErrorText(reviewsQuery.error, "Unable to load project reviews.")
        : "",
    [reviewsQuery.error],
  );

  // Calculate stats
  const stats = useMemo(() => {
    if (!reviews.length) {
      return {
        totalReviews: 0,
        averageRating: 0,
        recentCount: 0,
      };
    }

    const totalReviews = reviews.length;
    const averageRating =
      reviews.reduce((sum, review) => sum + review.rate, 0) / totalReviews;

    // Reviews from last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentCount = reviews.filter(
      (review) => new Date(review.createdAt) > sevenDaysAgo,
    ).length;

    return {
      totalReviews,
      averageRating,
      recentCount,
    };
  }, [reviews]);

  function handleDelete(id: number) {
    deleteMutation.mutate(id);
  }

  function handleClearFilters() {
    setRating(undefined);
    setSearch("");
    setPageNumber(1);
  }

  function handlePreviousPage() {
    setPageNumber((prev) => Math.max(1, prev - 1));
  }

  function handleNextPage() {
    if (hasNextPage) {
      setPageNumber((prev) => prev + 1);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Project Reviews</h1>
        <p className="mt-2 text-gray-600">
          View and moderate customer reviews submitted through the website.
        </p>
      </div>

      {/* Error */}
      {queryError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-800">{queryError}</p>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Reviews
              </p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {stats.totalReviews}
              </p>
            </div>
            <div className="rounded-full bg-blue-100 p-3">
              <MessageSquare className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Average Rating
              </p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {stats.averageRating.toFixed(1)}
              </p>
            </div>
            <div className="rounded-full bg-yellow-100 p-3">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Last 7 Days</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {stats.recentCount}
              </p>
            </div>
            <div className="rounded-full bg-green-100 p-3">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <ReviewsProjectFilters
        rating={rating}
        search={search}
        onRatingChange={setRating}
        onSearchChange={setSearch}
        onClear={handleClearFilters}
      />

      {/* Table */}
      <ReviewsProjectTable
        reviews={reviews}
        isLoading={reviewsQuery.isLoading}
        onDelete={handleDelete}
        isDeleting={deleteMutation.isPending}
      />

      {/* Pagination */}
      {!reviewsQuery.isLoading && reviews.length > 0 && (
        <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPageNumber(1);
              }}
              className="rounded-md border border-gray-300 py-1 pl-3 pr-8 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {pageSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">
              Page {pageNumber}
            </span>
            <div className="flex gap-1">
              <button
                onClick={handlePreviousPage}
                disabled={pageNumber === 1}
                className="rounded p-1 hover:bg-gray-100 disabled:opacity-50 disabled:hover:bg-transparent"
              >
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              </button>
              <button
                onClick={handleNextPage}
                disabled={!hasNextPage}
                className="rounded p-1 hover:bg-gray-100 disabled:opacity-50 disabled:hover:bg-transparent"
              >
                <ChevronRight className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
