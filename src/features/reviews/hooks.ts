"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getPublicReviews, submitReview } from "./api";
import type { SubmitReviewFormValues } from "./types";

const reviewsQueryKey = ["public", "reviews-project"] as const;

export function usePublicReviewsQuery(params: {
  pageNumber: number;
  pageSize: number;
}) {
  return useQuery({
    queryKey: [...reviewsQueryKey, params],
    queryFn: () => getPublicReviews(params),
  });
}

export function useSubmitReviewMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: SubmitReviewFormValues) => submitReview(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: reviewsQueryKey });
    },
  });
}
