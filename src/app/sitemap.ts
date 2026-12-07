import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

const pages = [
  { path: "/", priority: 1 },
  { path: "/services/", priority: 0.9 },
  { path: "/about/", priority: 0.8 },
  { path: "/portfolio/", priority: 0.8 },
  { path: "/contact/", priority: 0.7 },
  { path: "/legal/", priority: 0.3 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority }) => ({
    url: new URL(path, siteConfig.url).toString(),
    priority,
  }));
}
