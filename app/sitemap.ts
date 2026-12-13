import type { MetadataRoute } from "next";
import { seo } from "@/app/portfolio-data";
import { indexableRoutes } from "@/app/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexableRoutes.map(({ path, priority }) => ({
    url: path === "/" ? `${seo.url}/` : `${seo.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
