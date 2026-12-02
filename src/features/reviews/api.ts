import { API_BASE_URL } from "@/src/shared/config/api";
import type {
  ApiResponse,
  ReviewProjectPublic,
  SubmitReviewFormValues,
} from "./types";

function getJsonHeaders() {
  return {
    Accept: "application/json, text/plain, */*",
    "Content-Type": "application/json",
  };
}

export async function getPublicReviews(params: {
  pageNumber: number;
  pageSize: number;
}) {
  const searchParams = new URLSearchParams();
  searchParams.set("pageNumber", String(params.pageNumber));
  searchParams.set("pageSize", String(params.pageSize));

  const response = await fetch(
    `${API_BASE_URL}/api/ReviewsProject?${searchParams}`,
    {
      headers: getJsonHeaders(),
    },
  );

  if (!response.ok) {
    throw new Error("Failed to load reviews");
  }

  return response.json() as Promise<ApiResponse<ReviewProjectPublic[]>>;
}

export async function submitReview(values: SubmitReviewFormValues) {
  const response = await fetch(`${API_BASE_URL}/api/ReviewsProject`, {
    method: "POST",
    headers: getJsonHeaders(),
    body: JSON.stringify({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      phone: "N/A", // Dummy phone - not collected from users
      comment: values.comment.trim(),
      rate: values.rate,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to submit review");
  }

  return response.json() as Promise<ApiResponse<ReviewProjectPublic>>;
}
