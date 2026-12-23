import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dishant Singh — Official Portfolio",
    short_name: "Dishant Singh",
    description:
      "Official portfolio of Dishant Singh (@DishantSingh-Inventor), Co-Founder of ORIGIN AI, InsightX Research, Origin Agency, and Orionova in New Delhi, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F5F7",
    theme_color: "#09090B",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
