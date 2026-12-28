import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LevelLine Pros",
    short_name: "LevelLine",
    description:
      "Independent directory of foundation repair, piering, slab leveling, crawlspace encapsulation, and basement waterproofing contractors.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f1ea",
    theme_color: "#121820",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
