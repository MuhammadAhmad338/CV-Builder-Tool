import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestGuide = guides.map((g) => g.updated).sort().at(-1);
  return [
    { url: siteConfig.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/builder`, lastModified: new Date(), changeFrequency: "monthly", priority: .9 },
    { url: `${siteConfig.url}/templates`, lastModified: new Date(), changeFrequency: "monthly", priority: .9 },
    { url: `${siteConfig.url}/resume-builder`, lastModified: new Date(), changeFrequency: "monthly", priority: .9 },
    { url: `${siteConfig.url}/guides`, lastModified: latestGuide, changeFrequency: "weekly", priority: .8 },
    ...guides.map((g) => ({
      url: `${siteConfig.url}/guides/${g.slug}`,
      lastModified: g.updated,
      changeFrequency: "monthly" as const,
      priority: .7,
    })),
    { url: `${siteConfig.url}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: .6 },
  ];
}
