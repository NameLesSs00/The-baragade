import { BlogsPage } from "@/src/features/blogs/components/blogs-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

export const metadata = createPageMetadata({
  title: "Egypt Travel Guides & Tips",
  description:
    "Read practical travel guides and local tips for exploring Hurghada, the Red Sea, and Egypt.",
  path: "/blogs",
});

export default function Page() {
  return <BlogsPage />;
}
