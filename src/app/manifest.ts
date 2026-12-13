import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "capegagalproject",
    short_name: "capegagal",
    description: "Pernah gagal? Mulai lagi, dan buktikan. Set a goal and post real proof of your progress.",
    start_url: "/",
    display: "standalone",
    background_color: "#2b1d3f",
    theme_color: "#2b1d3f",
    lang: "id",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
