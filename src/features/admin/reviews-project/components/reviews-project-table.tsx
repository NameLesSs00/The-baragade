import { Eye, Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import type { ReviewProject } from "../types";
import { ReviewRatingStars } from "./review-rating-stars";
import { DeleteReviewDialog } from "./delete-review-dialog";
import { ViewReviewDialog } from "./view-review-dialog";

type ReviewsProjectTableProps = {
  reviews: ReviewProject[];
  isLoading: boolean;
  onDelete: (id: number) => void;
  isDeleting: boolean;
};

export function ReviewsProjectTable({
  reviews,
  isLoading,
  onDelete,
  isDeleting,
}: ReviewsProjectTableProps) {
  const [reviewToDelete, setReviewToDelete] = useState<ReviewProject | null>(
    null,
  );
  const [reviewToView, setReviewToView] = useState<ReviewProject | null>(null);

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-12 text-center">
        <p className="text-gray-600">
          No reviews found. Users can submit reviews via the website.
        </p>
      </div>
    );
  }

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function handleDeleteConfirm() {
    if (reviewToDelete) {
      onDelete(reviewToDelete.id);
      setReviewToDelete(null);
    }
  }

  return (
    <>
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Email
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Rating
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Comment
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Date
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">
                    <p className="font-medium text-gray-900">
                      {review.firstName} {review.lastName}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-900">{review.email}</p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <ReviewRatingStars rating={review.rate} size="sm" />
                  </td>
                  <td className="max-w-xs px-4 py-3">
                    <p className="truncate text-sm text-gray-900">
                      {review.comment.length > 60
                        ? `${review.comment.slice(0, 60)}...`
                        : review.comment}
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                    {formatDate(review.createdAt)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setReviewToView(review)}
                        className="rounded p-1 text-blue-600 hover:bg-blue-50"
                        title="View full review"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setReviewToDelete(review)}
                        className="rounded p-1 text-red-600 hover:bg-red-50"
                        title="Delete review"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {reviewToDelete && (
        <DeleteReviewDialog
          review={reviewToDelete}
          isDeleting={isDeleting}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setReviewToDelete(null)}
        />
      )}

      {reviewToView && (
        <ViewReviewDialog
          review={reviewToView}
          onClose={() => setReviewToView(null)}
        />
      )}
    </>
  );
}
