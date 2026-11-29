import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Clock3 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { getGuides } from "@/lib/guides";
import { siteConfig } from "@/lib/site";
import { format, getDictionary } from "@/lib/dictionaries";
import { hasLocale, languageAlternates, localePath } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/guides">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).guidesPage;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: languageAlternates(lang, "/guides"),
    openGraph: {
      title: `${t.metaTitle} | ${siteConfig.name}`,
      description: t.ogDescription,
      url: localePath(lang, "/guides"),
    },
  };
}

export default async function GuidesPage({ params }: PageProps<"/[lang]/guides">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (await getDictionary(lang)).guidesPage;
  const guides = await getGuides(lang);
  const href = (path: string) => localePath(lang, path);
  const abs = (path: string) => `${siteConfig.url}${href(path) === "/" ? "" : href(path)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: t.metaTitle,
        url: abs("/guides"),
        inLanguage: lang,
        description: t.metaDescription,
        hasPart: guides.map((g) => ({
          "@type": "Article",
          headline: g.title,
          url: abs(`/guides/${g.slug}`),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: abs("/") },
          { "@type": "ListItem", position: 2, name: t.guides, item: abs("/guides") },
        ],
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <section className="page-hero">
        <span className="kicker">{t.kicker}</span>
        <h1>{t.title}</h1>
        <p>{t.lead}</p>
      </section>
      <section className="guide-grid">
        {guides.map((g) => (
          <article key={g.slug} className="guide-card">
            <span className="guide-meta">
              {g.category} · <Clock3 size={12} /> {format(t.minRead, { n: g.readingMinutes })}
            </span>
            <h2>
              <Link href={href(`/guides/${g.slug}`)}>{g.headline}</Link>
            </h2>
            <p>{g.description}</p>
            <span className="text-link strong" aria-hidden="true">
              {t.readGuide} <ArrowRight size={15} />
            </span>
          </article>
        ))}
      </section>
    </main>
  );
}
