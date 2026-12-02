import { GallerySection } from "@/src/features/gallery/components/gallery-section";
import { createPageMetadata } from "@/src/shared/seo/metadata";

export const metadata = createPageMetadata({
  title: "Hurghada & Red Sea Photo Gallery",
  description:
    "Browse photos of Red Sea islands, desert safaris, and excursions from Hurghada.",
  path: "/gallery",
});

export default function GalleryPage() {
  return <GallerySection />;
}
