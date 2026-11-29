import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Clock3 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { guides } from "@/lib/guides";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV Writing Guides & Career Advice",
  description:
    "Free, practical CV writing guides: how to write a CV, choose the best CV format, beat applicant tracking systems and write a personal statement that gets read.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: `CV Writing Guides & Career Advice | ${siteConfig.name}`,
    description: "Practical, no-nonsense advice to help you write a CV that gets interviews.",
    url: "/guides",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "CV Writing Guides",
      url: `${siteConfig.url}/guides`,
      description: metadata.description,
      hasPart: guides.map((g) => ({
        "@type": "Article",
        headline: g.title,
        url: `${siteConfig.url}/guides/${g.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${siteConfig.url}/guides` },
      ],
    },
  ],
};

export default async function GuidesPage({ params }: PageProps<"/[lang]/guides">) {
  if ((await params).lang !== "en") notFound();
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <section className="page-hero">
        <span className="kicker">CV GUIDES</span>
        <h1>Advice that gets you hired.</h1>
        <p>
          Practical, no-nonsense guides to writing a CV that gets read: from
          structure and formatting to keywords and personal statements.
        </p>
      </section>
      <section className="guide-grid">
        {guides.map((g) => (
          <article key={g.slug} className="guide-card">
            <span className="guide-meta">
              {g.category} · <Clock3 size={12} /> {g.readingMinutes} min read
            </span>
            <h2>
              <Link href={`/guides/${g.slug}`}>{g.headline}</Link>
            </h2>
            <p>{g.description}</p>
            <span className="text-link strong" aria-hidden="true">
              Read guide <ArrowRight size={15} />
            </span>
          </article>
        ))}
      </section>
    </main>
  );
}
