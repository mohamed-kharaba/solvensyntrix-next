import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Solven Syntrix — Digital Infrastructure for the Syrian Market",
    short_name: siteConfig.name,
    description:
      "We build websites and apps, run SEO and digital marketing, and connect investors from Saudi Arabia, the UAE and Turkey with opportunities in the Syrian market.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/icon-dark.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/favicon-dark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: siteConfig.appleTouchIcon,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
