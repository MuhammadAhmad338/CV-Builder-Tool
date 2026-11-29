import Link from "next/link";
import SiteHeader, { BrandIcon } from "@/components/SiteHeader";
import {
  ArrowRight,
  Check,
  Clock3,
  Download,
  FileCheck2,
  LayoutTemplate,
  LockKeyhole,
  PencilLine,
  Sparkles,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, languageAlternates, localePath } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { alternates: languageAlternates(lang, "/") };
}

const featureIcons = [<FileCheck2 key="a" />, <Zap key="b" />, <LayoutTemplate key="c" />, <Download key="d" />, <LockKeyhole key="e" />, <Clock3 key="f" />];
const stepIcons = [<PencilLine key="a" />, <LayoutTemplate key="b" />, <Download key="c" />];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.home;
  const f = dict.footer;
  const href = (path: string) => localePath(lang, path);
  const faqs = t.faqs;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "CVBuilder Tool",
        alternateName: ["CV Builder Tool", "CV Maker", "Free CV Builder", "Resume Builder"],
        url: `${siteConfig.url}${lang === "en" ? "" : href("/")}`,
        inLanguage: lang,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        description: dict.meta.description,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: t.features.map((x) => x.title),
      },
      {
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: faqs.map(({ question, answer }) => ({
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <section className="hero">
        <div className="eyebrow hero-kicker">
          <Sparkles size={14} /> {t.kicker}
        </div>
        <h1>
          {t.titleLine1}
          <br />
          <em>{t.titleLine2}</em>
        </h1>
        <p>{t.lead}</p>
        <div className="hero-actions">
          <Link href={href("/builder")} className="button">
            {t.cta} <ArrowRight size={17} />
          </Link>
          <Link href={href("/templates")} className="text-link">
            {t.viewTemplates} <span>↗</span>
          </Link>
        </div>
        <div className="trust">
          <span>
            <span className="avatars">AM</span>
            <span className="avatars peach">JS</span>
            <span className="avatars green">KL</span>
          </span>
          <span>
            <b>{t.trustTitle}</b>
            <small>
              <Check size={13} /> {t.trustNote}
            </small>
          </span>
        </div>
        <div className="hero-product">
          <div className="product-bar">
            <BrandIcon small />
            <span>{t.mock.docTitle}</span>
            <span className="saved">
              <Check size={13} /> {t.mock.saved}
            </span>
            <button>{t.mock.download}</button>
          </div>
          <div className="product-body">
            <div className="fake-editor">
              <b>{t.mock.personal}</b>
              {t.mock.fields.map((x, i) => (
                <div className="fake-input" key={x}>
                  <small>{x}</small>
                  <span>
                    {
                      [
                        "Alex Morgan",
                        "Senior Product Designer",
                        "alex.morgan@example.com",
                        "+1 415 555 0142",
                      ][i]
                    }
                  </span>
                </div>
              ))}
            </div>
            <div className="fake-page" dir="ltr">
              <small>ALEX MORGAN</small>
              <h3>Senior Product Designer</h3>
              <p>
                San Francisco, CA · alex.morgan@example.com · +1 415 555 0142
              </p>
              <hr />
              <b>{t.mock.profile}</b>
              <p>
                Product designer with 7+ years of experience turning complex
                problems into simple, intuitive digital experiences.
              </p>
              <b>{t.mock.experience}</b>
              <h4>
                Senior Product Designer <span>2022 — {t.mock.present}</span>
              </h4>
              <p>Northstar Labs · San Francisco, CA</p>
              <ul>
                <li>Led end-to-end design for the core analytics platform.</li>
                <li>Built a cross-product design system used by five teams.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="section">
        <div className="section-heading">
          <span>{t.featuresKicker}</span>
          <h2>{t.featuresTitle}</h2>
          <p>{t.featuresText}</p>
        </div>
        <div className="feature-grid">
          {t.features.map((x, i) => (
            <article key={x.title}>
              <i>{featureIcons[i]}</i>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="workflow">
        <div>
          <span className="kicker">{t.howKicker}</span>
          <h2>
            {t.howTitleLine1}
            <br />
            {t.howTitleLine2}
          </h2>
          <p>{t.howText}</p>
          <Link href={href("/builder")} className="text-link strong">
            {t.howCta} <ArrowRight size={16} />
          </Link>
        </div>
        <ol>
          {t.steps.map((step, i) => (
            <li key={step.title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <i>{stepIcons[i]}</i>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="seo-copy">
        <div className="section-heading">
          <span>{t.seoKicker}</span>
          <h2>{t.seoTitle}</h2>
        </div>
        <div className="seo-copy-grid">
          <div>
            <h3>{t.seo1Title}</h3>
            <p>{t.seo1p1}</p>
            <p>
              {t.seo1p2.before}
              <Link href={href("/templates")}>{t.seo1p2.link}</Link>
              {t.seo1p2.after}
            </p>
          </div>
          <div>
            <h3>{t.seo2Title}</h3>
            <p>
              {t.seo2p1.before}
              <Link href={href("/resume-builder")}>{t.seo2p1.link}</Link>
              {t.seo2p1.after}
            </p>
            <p>
              {t.seo2p2.before}
              <Link href="/guides/cv-vs-resume">{t.seo2p2.link1}</Link>
              {t.seo2p2.middle}
              <Link href="/guides/how-to-write-a-cv">{t.seo2p2.link2}</Link>
              {t.seo2p2.after}
            </p>
          </div>
          <div>
            <h3>{t.seo3Title}</h3>
            <p>{t.seo3p1}</p>
            <p>{t.seo3p2}</p>
          </div>
        </div>
      </section>
      <section className="faq-section">
        <div className="section-heading">
          <span>{t.faqKicker}</span>
          <h2>{t.faqTitle}</h2>
          <p>{t.faqText}</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <details key={faq.question} open={i === 0}>
              <summary>
                {faq.question}
                <span>+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="cta">
        <div className="eyebrow light">
          <Sparkles size={14} /> {t.ctaKicker}
        </div>
        <h2>{t.ctaTitle}</h2>
        <p>{t.ctaText}</p>
        <Link href={href("/builder")} className="button white">
          {t.ctaButton} <ArrowRight size={17} />
        </Link>
      </section>
      <footer>
        <div className="footer-main">
          <span>
            <b>CVBuilder Tool</b> — {f.tagline}
          </span>
          <nav className="footer-links" aria-label={f.nav}>
            <Link href={href("/templates")}>{f.templates}</Link>
            <Link href={href("/resume-builder")}>{f.resumeBuilder}</Link>
            <Link href="/guides">{f.guides}</Link>
            <Link href={href("/about")}>{f.about}</Link>
            <Link href={href("/builder")}>{f.builder}</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>{f.rights}</small>
          <div className="store-links" aria-label={f.storeLinks}>
            <a
              href="https://apps.apple.com/us/search?term=CVBuilder%20Tool"
              target="_blank"
              rel="noopener noreferrer"
              className="store-badge"
              aria-label={f.appStoreLabel}
            >
              <svg
                className="store-icon store-icon-apple"
                viewBox="0 0 384 512"
                aria-hidden="true"
              >
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5c0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.7-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.8-89-61.6-91.9ZM261.4 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3Z" />
              </svg>
              <span>
                <small>{f.appStoreSmall}</small>
                <strong>App Store</strong>
              </span>
            </a>
            <a
              href="https://play.google.com/store/search?q=CVBuilder%20Tool&amp;c=apps"
              target="_blank"
              rel="noopener noreferrer"
              className="store-badge"
              aria-label={f.playLabel}
            >
              <svg
                className="store-icon store-icon-play"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#00d7fe"
                  d="M3.4 2.6c-.25.3-.4.76-.4 1.3v16.2c0 .54.15 1 .4 1.3L13.8 12 3.4 2.6Z"
                />
                <path
                  fill="#00f076"
                  d="m14.45 11.42 3.35-3.03L5.14 1.3c-.48-.27-.93-.3-1.28-.12l10.59 10.24Z"
                />
                <path
                  fill="#ffed35"
                  d="m14.45 12.58 3.35 3.03 2.77-1.55c.92-.52.92-1.59 0-2.1l-2.77-1.57-3.35 3.03Z"
                />
                <path
                  fill="#ff3b4e"
                  d="M3.86 22.82c.35.18.8.15 1.28-.12l12.66-7.09-3.35-3.03L3.86 22.82Z"
                />
              </svg>
              <span>
                <small>{f.playSmall}</small>
                <strong>Google Play</strong>
              </span>
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
