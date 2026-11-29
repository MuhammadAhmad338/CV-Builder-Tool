import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { getGuide, guides } from "@/lib/guides";
import { siteConfig } from "@/lib/site";

export const dynamicParams = false;

// Guides are English-only: proxy.ts redirects /{locale}/guides/* to the English URL,
// and GuidePage returns 404 for any other language. (Returning [] here for non-English
// parents makes Next skip the route entirely, so every language gets the slugs.)
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/guides/[slug]">): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const url = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: guide.title,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description },
  };
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function GuidePage({ params }: PageProps<"/[lang]/guides/[slug]">) {
  const { lang, slug } = await params;
  if (lang !== "en") notFound();
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = `${siteConfig.url}/guides/${guide.slug}`;
  const related = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        url,
        mainEntityOfPage: url,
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
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${siteConfig.url}/guides` },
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
          <Link href="/">Home</Link> <span>/</span> <Link href="/guides">Guides</Link>
        </nav>
        <span className="kicker">{guide.category.toUpperCase()}</span>
        <h1>{guide.headline}</h1>
        <p>{guide.description}</p>
        <small className="guide-meta">
          Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time> · {guide.readingMinutes} min read
        </small>
      </section>

      <article className="about-content guide-body">
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href = "", children }) =>
              href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
          }}
        >
          {guide.body}
        </Markdown>

        {guide.faqs?.length ? (
          <>
            <h2>Frequently asked questions</h2>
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
          <h2>Ready to build your CV?</h2>
          <p>Free, ATS-friendly templates, a live preview and instant PDF download. No sign-up needed.</p>
          <Link href="/builder" className="button">
            Create my CV <ArrowRight size={16} />
          </Link>
        </div>
      </article>

      <section className="guide-grid related">
        <h2>More CV guides</h2>
        {related.map((g) => (
          <article key={g.slug} className="guide-card">
            <span className="guide-meta">{g.category} · {g.readingMinutes} min read</span>
            <h3>
              <Link href={`/guides/${g.slug}`}>{g.headline}</Link>
            </h3>
            <p>{g.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
