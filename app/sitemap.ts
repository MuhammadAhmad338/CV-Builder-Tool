import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { guides } from "@/lib/guides";
import { htmlLang, localePath, locales } from "@/lib/i18n";

const abs = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

/** One entry per language for pages that exist in every language, each listing its hreflang siblings. */
function translated(path: string, changeFrequency: "weekly" | "monthly", priority: number, lastModified: Date | string = new Date()): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [htmlLang[l], abs(localePath(l, path))]));
  return locales.map((l) => ({
    url: abs(localePath(l, path)),
    lastModified,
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
    ...translated("/guides", "weekly", .8, latestGuide),
    ...guides.flatMap((g) => translated(`/guides/${g.slug}`, "monthly", .7, g.updated)),
    ...translated("/about", "monthly", .6),
  ];
}
