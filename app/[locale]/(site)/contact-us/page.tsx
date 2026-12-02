import { ContactSection } from "@/src/features/contact/components/contact-section";
import { createPageMetadata } from "@/src/shared/seo/metadata";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Zabargad to plan a desert safari, Red Sea excursion, diving trip, or day tour from Hurghada.",
  path: "/contact-us",
});

export default function ContactUsPage() {
  return <ContactSection />;
}
