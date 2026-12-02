import { AlertTriangle, Loader2 } from "lucide-react";
import type { ReviewProject } from "../types";
import { ReviewRatingStars } from "./review-rating-stars";

type DeleteReviewDialogProps = {
  review: ReviewProject;
  isDeleting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function DeleteReviewDialog({
  review,
  isDeleting,
  onConfirm,
  onCancel,
}: DeleteReviewDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#123739]/45 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
    >
      <div className="w-full max-w-md rounded-lg bg-white p-5 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-5 w-5 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Delete Review
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              This action cannot be undone. This will permanently delete the
              review.
            </p>
          </div>
        </div>

        <div className="mb-6 rounded-md border border-gray-200 bg-gray-50 p-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-medium text-gray-900">
              {review.firstName} {review.lastName}
            </p>
            <ReviewRatingStars rating={review.rate} size="sm" />
          </div>
          <p className="text-sm text-gray-600">
            {review.comment.length > 100
              ? `${review.comment.slice(0, 100)}...`
              : review.comment}
          </p>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="flex flex-1 items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isDeleting && <Loader2 className="h-4 w-4 animate-spin" />}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
