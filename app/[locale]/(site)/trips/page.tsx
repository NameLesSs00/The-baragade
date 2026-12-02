import { Suspense } from "react";
import { TripsPage } from "@/src/features/tours/components/trips-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

export const metadata = createPageMetadata({
  title: "Hurghada Tours & Excursions",
  description:
    "Explore tours from Hurghada, including Red Sea boat trips, desert safaris, snorkeling, diving, and Egypt excursions.",
  path: "/trips",
});

export default function Page() {
  return (
    <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-[#F36F21] border-t-transparent" /></div>}>
      <TripsPage />
    </Suspense>
  );
}
