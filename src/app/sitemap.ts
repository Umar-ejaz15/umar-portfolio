import type { MetadataRoute } from "next";
import { projects } from "@/data/site";
import { freeTools } from "@/data/tools";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Stable, truthful lastModified dates so Google trusts <lastmod> for crawl scheduling
  const UPDATED_CORE = "2026-12-10";
  const UPDATED_TOOLS = "2026-12-06";
  const UPDATED_EVERGREEN = "2026-12-05";

  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"], string][] = [
    ["/", 1, "monthly", UPDATED_CORE],
    ["/work", 0.9, "monthly", UPDATED_CORE],
    ["/tools", 0.9, "weekly", UPDATED_TOOLS],
    ["/about", 0.8, "monthly", UPDATED_EVERGREEN],
    ["/wins", 0.7, "yearly", UPDATED_EVERGREEN],
    ["/services", 0.8, "monthly", UPDATED_EVERGREEN],
    ["/pricing", 0.85, "monthly", UPDATED_EVERGREEN],
    ["/contact", 0.8, "monthly", UPDATED_CORE],
    ["/resume", 0.6, "monthly", UPDATED_EVERGREEN],
    ["/archive", 0.6, "monthly", UPDATED_CORE],
    ["/now", 0.5, "monthly", UPDATED_CORE],
    ["/uses", 0.4, "yearly", UPDATED_CORE],
    ["/colophon", 0.3, "yearly", UPDATED_CORE],
    ["/legal", 0.3, "yearly", UPDATED_EVERGREEN],
  ];

  return [
    ...pages.map(([path, priority, changeFrequency, lastModified]) => ({
      url: path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`,
      lastModified,
      changeFrequency,
      priority,
    })),
    ...freeTools.map((t) => ({
      url: `${SITE_URL}/tools/${t.slug}`,
      lastModified: UPDATED_TOOLS,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...projects.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      lastModified: UPDATED_CORE,
      changeFrequency: "monthly" as const,
      priority: p.featured ? 0.75 : 0.5,
      images: [`${SITE_URL}${p.image}`],
    })),
  ];
}
