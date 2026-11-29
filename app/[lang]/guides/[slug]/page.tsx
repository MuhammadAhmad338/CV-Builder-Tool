import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { getGuide, getGuides, guides } from "@/lib/guides";
import { siteConfig } from "@/lib/site";
import { format, getDictionary } from "@/lib/dictionaries";
import { hasLocale, htmlLang, languageAlternates, localePath, ogLocale } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/guides/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const guide = await getGuide(slug, lang);
  if (!guide) return {};
  const path = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: languageAlternates(lang, path),
    openGraph: {
      type: "article",
      url: localePath(lang, path),
      locale: ogLocale[lang],
      title: guide.title,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description },
  };
}

const formatDate = (iso: string, locale: string) =>
  new Date(iso).toLocaleDateString(locale === "en" ? "en-GB" : locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function GuidePage({ params }: PageProps<"/[lang]/guides/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const all = await getGuides(lang);
  const guide = all.find((g) => g.slug === slug);
  if (!guide) notFound();
  const t = (await getDictionary(lang)).guidesPage;
  const href = (path: string) => localePath(lang, path);
  const abs = (path: string) => `${siteConfig.url}${href(path) === "/" ? "" : href(path)}`;

  const url = abs(`/guides/${guide.slug}`);
  const related = all.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        url,
        mainEntityOfPage: url,
        inLanguage: lang,
        datePublished: guide.published,
        dateModified: guide.updated,
        keywords: guide.keywords.join(", "),
        image: `${siteConfig.url}/opengraph-image`,
        author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: abs("/") },
          { "@type": "ListItem", position: 2, name: t.guides, item: abs("/guides") },
          { "@type": "ListItem", position: 3, name: guide.headline, item: url },
        ],
      },
      ...(guide.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: guide.faqs.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <section className="page-hero guide-hero">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href={href("/")}>{t.home}</Link> <span>/</span> <Link href={href("/guides")}>{t.guides}</Link>
        </nav>
        <span className="kicker">{guide.category.toUpperCase()}</span>
        <h1>{guide.headline}</h1>
        <p>{guide.description}</p>
        <small className="guide-meta">
          {t.updated} <time dateTime={guide.updated}>{formatDate(guide.updated, htmlLang[lang])}</time> · {format(t.minRead, { n: guide.readingMinutes })}
        </small>
      </section>

      <article className="about-content guide-body">
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href = "", children }) =>
              href.startsWith("/") ? <Link href={localePath(lang, href)}>{children}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
          }}
        >
          {guide.body}
        </Markdown>

        {guide.faqs?.length ? (
          <>
            <h2>{t.faqTitle}</h2>
            <div className="faq-list guide-faqs">
              {guide.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    {faq.question}
                    <span>+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </>
        ) : null}

        <div className="guide-cta">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
          <Link href={href("/builder")} className="button">
            {t.ctaButton} <ArrowRight size={16} />
          </Link>
        </div>
      </article>

      <section className="guide-grid related">
        <h2>{t.related}</h2>
        {related.map((g) => (
          <article key={g.slug} className="guide-card">
            <span className="guide-meta">{g.category} · {format(t.minRead, { n: g.readingMinutes })}</span>
            <h3>
              <Link href={href(`/guides/${g.slug}`)}>{g.headline}</Link>
            </h3>
            <p>{g.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
