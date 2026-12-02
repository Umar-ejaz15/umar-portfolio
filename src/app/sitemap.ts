import type { MetadataRoute } from "next";
import { projects } from "@/data/site";
import { freeTools } from "@/data/tools";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "monthly"],
    ["/work", 0.9, "monthly"],
    ["/tools", 0.9, "weekly"],
    ["/about", 0.8, "monthly"],
    ["/wins", 0.7, "yearly"],
    ["/services", 0.8, "monthly"],
    ["/pricing", 0.85, "monthly"],
    ["/contact", 0.7, "yearly"],
    ["/resume", 0.6, "monthly"],
    ["/archive", 0.5, "yearly"],
    ["/now", 0.5, "monthly"],
    ["/uses", 0.4, "yearly"],
    ["/colophon", 0.3, "yearly"],
    ["/legal", 0.3, "yearly"],
  ];
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority })),
    ...freeTools.map((t) => ({ url: `${SITE_URL}/tools/${t.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 })),
    ...projects.map((p) => ({ url: `${SITE_URL}/work/${p.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: p.featured ? 0.7 : 0.4, images: [`${SITE_URL}${p.image}`] })),
  ];
}
