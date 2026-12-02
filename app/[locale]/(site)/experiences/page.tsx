import { DestinationsPage } from "@/src/features/destinations/components/destinations-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experiences & Destinations in Egypt",
  description:
    "Explore Egypt's top experiences with Zabargad. From the Red Sea to Luxor and Cairo, discover where to go and what to see.",
  openGraph: {
    title: "Zabargad Experiences & Destinations",
    description:
      "Discover Egypt's best travel experiences from Hurghada to Luxor, Cairo, and Aswan.",
  },
};

export default function Page() {
  return <DestinationsPage />;
}
