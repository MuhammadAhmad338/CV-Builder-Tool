import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Download, FileCheck2, LayoutTemplate, LockKeyhole, PencilLine, Zap } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { siteConfig } from "@/lib/site";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, languageAlternates, localePath } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/resume-builder">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { metaTitle: title, metaDescription: description } = (await getDictionary(lang)).resume;
  return {
    title,
    description,
    keywords: ["resume builder", "free resume builder", "resume maker", "resume", "resume templates", "ATS resume", "online resume builder", "make a resume"],
    alternates: languageAlternates(lang, "/resume-builder"),
    openGraph: { title: `${title} | ${siteConfig.name}`, description, url: localePath(lang, "/resume-builder") },
    twitter: { card: "summary_large_image", title, description },
  };
}

const featureIcons = [<FileCheck2 key="a" />, <Zap key="b" />, <LayoutTemplate key="c" />, <Download key="d" />, <LockKeyhole key="e" />, <PencilLine key="f" />];

export default async function ResumeBuilderPage({ params }: PageProps<"/[lang]/resume-builder">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (await getDictionary(lang)).resume;
  const href = (path: string) => localePath(lang, path);
  const abs = (path: string) => `${siteConfig.url}${href(path) === "/" ? "" : href(path)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: t.metaTitle,
        url: abs("/resume-builder"),
        inLanguage: lang,
        description: t.metaDescription,
        about: {
          "@type": "SoftwareApplication",
          name: "CVBuilder Tool Resume Builder",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.breadcrumbHome, item: abs("/") },
          { "@type": "ListItem", position: 2, name: t.breadcrumbPage, item: abs("/resume-builder") },
        ],
      },
      {
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: t.faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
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
        <div className="hero-actions">
          <Link href={href("/builder")} className="button">
            {t.cta} <ArrowRight size={17} />
          </Link>
          <Link href={href("/templates")} className="text-link">
            {t.browse} <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40, paddingBottom: 30 }}>
        <div className="section-heading">
          <span>{t.whyKicker}</span>
          <h2>{t.whyTitle}</h2>
          <p>{t.whyText}</p>
        </div>
        <div className="feature-grid">
          {t.features.map((f, i) => (
            <article key={f.title}>
              <i>{featureIcons[i]}</i>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <article className="about-content guide-body">
        <h2>{t.stepsTitle}</h2>
        <ol>
          {t.steps.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong> {s.text}
            </li>
          ))}
        </ol>

        <h2>{t.includeTitle}</h2>
        <p>{t.includeText}</p>
        <ul>
          {t.include.map((s) => (
            <li key={s.title}><strong>{s.title}</strong> {s.text}</li>
          ))}
        </ul>

        <h2>{t.tipsTitle}</h2>
        <ul>
          {t.tips.map((s) => (
            <li key={s.title}><strong>{s.title}</strong> {s.text}</li>
          ))}
        </ul>
        <p>
          {t.more.before}
          <Link href={href("/guides/ats-friendly-cv")}>{t.more.link1}</Link>
          {t.more.sep1}
          <Link href={href("/guides/cv-format")}>{t.more.link2}</Link>
          {t.more.sep2}
          <Link href={href("/guides/cv-vs-resume")}>{t.more.link3}</Link>
          {t.more.after}
        </p>

        <h2>{t.faqTitle}</h2>
        <div className="faq-list guide-faqs">
          {t.faqs.map((faq, i) => (
            <details key={faq.question} open={i === 0}>
              <summary>
                {faq.question}
                <span>+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="guide-cta">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
          <Link href={href("/builder")} className="button">
            {t.cta} <ArrowRight size={16} />
          </Link>
        </div>
      </article>
    </main>
  );
}
