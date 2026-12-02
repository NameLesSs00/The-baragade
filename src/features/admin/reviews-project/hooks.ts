"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  deleteReviewProject,
  getReviewProjectById,
  getReviewsProject,
} from "./api";
import type { ReviewProjectListParams } from "./types";

const reviewsProjectQueryKey = ["admin", "reviews-project"] as const;

export function useReviewsProjectQuery(params: ReviewProjectListParams) {
  return useQuery({
    queryKey: [...reviewsProjectQueryKey, params],
    queryFn: () => getReviewsProject(params),
  });
}

export function useReviewProjectQuery(id: number | null) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: [...reviewsProjectQueryKey, "detail", id],
    queryFn: () => getReviewProjectById(id as number),
  });
}

export function useDeleteReviewProjectMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteReviewProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: reviewsProjectQueryKey });
    },
  });
}
