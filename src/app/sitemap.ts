import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes = [
    { route: "", updated: "2026-07-24" },
    { route: "/products/ai-commerce-support", updated: "2026-07-24" },
    { route: "/demos/ai-commerce-support", updated: "2026-07-24" },
    { route: "/solutions", updated: "2026-07-22" },
    { route: "/guides", updated: "2026-07-24" },
    { route: "/about", updated: "2026-07-24" },
  ];

  const corePages = coreRoutes.map(({ route, updated }) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(`${updated}T00:00:00+08:00`),
  }));

  const guidePages = guides.map((guide) => ({
    url: `${siteUrl}/guides/${guide.slug}`,
    lastModified: new Date(`${guide.updated}T00:00:00+08:00`),
  }));

  return [...corePages, ...guidePages];
}
