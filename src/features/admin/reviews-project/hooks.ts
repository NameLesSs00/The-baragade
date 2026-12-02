"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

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
      void queryClient.invalidateQueries({ queryKey: reviewsProjectQueryKey });
      toast.success("Review deleted", {
        description: "The project review has been removed successfully.",
      });
    },
    onError: (error) => {
      toast.error("Unable to delete review", {
        description:
          error instanceof Error
            ? error.message
            : "Please try again.",
      });
    },
  });
}
