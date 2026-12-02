import { AboutPage } from "@/src/features/about/components/about-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about Zabargad and our tours and excursions from Hurghada across the Red Sea and Egypt.",
  path: "/about",
});

export default function Page() {
  return <AboutPage />;
}
