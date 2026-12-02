import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zabaragedae - Hurghada Excursions & Red Sea Tours",
    short_name: "Zabaragedae",
    description:
      "Explore island trips, desert safaris, diving and cultural tours from Hurghada with Zabaragedae.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdfcf9",
    theme_color: "#075c61",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
