import type { MetadataRoute } from "next";
import { business } from "@/lib/site-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: business.shortName,
    description: "Dog and cat grooming salon in Lakeland, FL.",
    start_url: "/",
    display: "browser",
    background_color: "#fbf8f2",
    theme_color: "#2b597d",
    icons: [
      { src: "/images/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/images/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
