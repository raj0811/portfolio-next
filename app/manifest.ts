import type { MetadataRoute } from "next";
import { seo } from "@/app/portfolio-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seo.siteName,
    short_name: seo.shortName,
    description: seo.description,
    start_url: "/",
    display: "browser",
    background_color: seo.themeColor,
    theme_color: seo.themeColor,
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
