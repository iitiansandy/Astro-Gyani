import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { publicRoutes } from "@/data/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-10-20");

  return publicRoutes.map((path) => ({
    url: path === "/" ? siteConfig.url : `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency: path === "/" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
