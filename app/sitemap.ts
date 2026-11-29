import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { guides } from "@/lib/guides";
import { htmlLang, localePath, locales } from "@/lib/i18n";

const abs = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

/** One entry per language for pages that exist in every language, each listing its hreflang siblings. */
function translated(path: string, changeFrequency: "weekly" | "monthly", priority: number): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [htmlLang[l], abs(localePath(l, path))]));
  return locales.map((l) => ({
    url: abs(localePath(l, path)),
    lastModified: new Date(),
    changeFrequency,
    priority: l === "en" ? priority : Math.round(priority * 0.9 * 10) / 10,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestGuide = guides.map((g) => g.updated).sort().at(-1);
  return [
    ...translated("/", "weekly", 1),
    ...translated("/builder", "monthly", .9),
    ...translated("/templates", "monthly", .9),
    ...translated("/resume-builder", "monthly", .9),
    { url: `${siteConfig.url}/guides`, lastModified: latestGuide, changeFrequency: "weekly", priority: .8 },
    ...guides.map((g) => ({
      url: `${siteConfig.url}/guides/${g.slug}`,
      lastModified: g.updated,
      changeFrequency: "monthly" as const,
      priority: .7,
    })),
    ...translated("/about", "monthly", .6),
  ];
}
