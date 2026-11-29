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

export const metadata: Metadata = { alternates: { canonical: "/" } };

const features = [
  {
    icon: <FileCheck2 />,
    title: "Built for ATS",
    text: "Clean layouts and structure designed to pass applicant tracking systems.",
  },
  {
    icon: <Zap />,
    title: "Real-time preview",
    text: "See every edit come to life instantly in a true-to-page preview.",
  },
  {
    icon: <LayoutTemplate />,
    title: "Professional templates",
    text: "Choose from refined designs built for every stage of your career.",
  },
  {
    icon: <Download />,
    title: "PDF ready",
    text: "Export a crisp, polished PDF that looks right on every device.",
  },
  {
    icon: <LockKeyhole />,
    title: "Private by design",
    text: "Your data stays in your browser. No account or upload required.",
  },
  {
    icon: <Clock3 />,
    title: "Ready in minutes",
    text: "Helpful structure makes it easy to build a strong CV, quickly.",
  },
];

const faqs = [
  {
    question: "Is CVBuilder Tool free to use?",
    answer:
      "Yes. You can build, preview, and download your CV without creating an account or paying a fee.",
  },
  {
    question: "Are the CV templates ATS-friendly?",
    answer:
      "Yes. CVBuilder Tool includes clean, single-column options designed for reliable applicant tracking system parsing, alongside more expressive professional templates.",
  },
  {
    question: "Where is my CV information stored?",
    answer:
      "Your CV data is saved locally in your browser. CVBuilder Tool does not require you to upload your personal career information to an account.",
  },
  {
    question: "Can I change templates without losing my work?",
    answer:
      "Yes. You can switch between all available templates at any time, and your entered information stays in place.",
  },
  {
    question: "How do I download my CV?",
    answer:
      "Choose a template in the builder and select Download PDF. CVBuilder Tool creates a polished A4 PDF ready for applications.",
  },
  {
    question: "Is CVBuilder Tool a CV maker or a resume builder?",
    answer:
      "Both. CVBuilder Tool works as a CV maker for UK, European and international applications and as a resume builder for US and Canadian jobs. The templates suit either document, so you can create a CV or a resume from the same details.",
  },
  {
    question: "What is the best free CV builder?",
    answer:
      "The best free CV builder lets you download your finished CV without paying, offers ATS-friendly templates and keeps your data private. CVBuilder Tool does all three: no account, no watermark, no paywall at download, and your details stay in your browser.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "CVBuilder Tool",
      alternateName: ["CV Builder Tool", "CV Maker", "Free CV Builder", "Resume Builder"],
      url: siteConfig.url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      description: siteConfig.description,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "ATS-friendly CV templates",
        "Real-time CV preview",
        "PDF downloads",
        "Local browser storage",
        "Free CV maker",
        "Free resume builder",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function Home() {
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
          <Sparkles size={14} /> Free CV maker &amp; resume builder
        </div>
        <h1>
          The free CV builder
          <br />
          <em>that opens doors.</em>
        </h1>
        <p>
          Make a clean, ATS-friendly CV or resume in minutes with professional
          templates, real-time editing and instant PDF downloads.
        </p>
        <div className="hero-actions">
          <Link href="/builder" className="button">
            Create my CV <ArrowRight size={17} />
          </Link>
          <Link href="/templates" className="text-link">
            View templates <span>↗</span>
          </Link>
        </div>
        <div className="trust">
          <span>
            <span className="avatars">AM</span>
            <span className="avatars peach">JS</span>
            <span className="avatars green">KL</span>
          </span>
          <span>
            <b>Built for ambitious people</b>
            <small>
              <Check size={13} /> Free. No sign-up needed.
            </small>
          </span>
        </div>
        <div className="hero-product">
          <div className="product-bar">
            <BrandIcon small />
            <span>Alex Morgan’s CV</span>
            <span className="saved">
              <Check size={13} /> Saved
            </span>
            <button>Download PDF</button>
          </div>
          <div className="product-body">
            <div className="fake-editor">
              <b>Personal details</b>
              {["Full name", "Job title", "Email", "Phone"].map((x, i) => (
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
            <div className="fake-page">
              <small>ALEX MORGAN</small>
              <h3>Senior Product Designer</h3>
              <p>
                San Francisco, CA · alex.morgan@example.com · +1 415 555 0142
              </p>
              <hr />
              <b>PROFILE</b>
              <p>
                Product designer with 7+ years of experience turning complex
                problems into simple, intuitive digital experiences.
              </p>
              <b>EXPERIENCE</b>
              <h4>
                Senior Product Designer <span>2022 — PRESENT</span>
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
          <span>EVERYTHING YOU NEED</span>
          <h2>A better CV, without the busywork.</h2>
          <p>
            Thoughtful tools that help you focus on telling your story—not
            formatting it.
          </p>
        </div>
        <div className="feature-grid">
          {features.map((f) => (
            <article key={f.title}>
              <i>{f.icon}</i>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="workflow">
        <div>
          <span className="kicker">HOW IT WORKS</span>
          <h2>
            From blank page to
            <br />
            job-ready in three steps.
          </h2>
          <p>
            No design skills, tutorials, or fiddly formatting. Just your
            experience, beautifully presented.
          </p>
          <Link href="/builder" className="text-link strong">
            Start building for free <ArrowRight size={16} />
          </Link>
        </div>
        <ol>
          <li>
            <span>01</span>
            <i>
              <PencilLine />
            </i>
            <div>
              <h3>Add your experience</h3>
              <p>Fill in your details with simple, guided sections.</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <i>
              <LayoutTemplate />
            </i>
            <div>
              <h3>Choose your style</h3>
              <p>Pick a professional template that feels like you.</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <i>
              <Download />
            </i>
            <div>
              <h3>Download and apply</h3>
              <p>Export your finished CV as a polished PDF.</p>
            </div>
          </li>
        </ol>
      </section>
      <section className="seo-copy">
        <div className="section-heading">
          <span>FREE ONLINE CV MAKER</span>
          <h2>One tool for your CV and your resume.</h2>
        </div>
        <div className="seo-copy-grid">
          <div>
            <h3>A CV maker that does the formatting for you</h3>
            <p>
              CVBuilder Tool is a free online CV maker. You add your experience,
              education and skills in simple guided sections, and the CV builder
              lays everything out on the page with consistent spacing, clear
              headings and professional typography. There&rsquo;s no fighting
              with margins in a word processor.
            </p>
            <p>
              Choose from{" "}
              <Link href="/templates">27 professional CV templates</Link>,
              covering ATS-friendly, modern, executive, minimal, creative and
              classic styles, and switch between them at any time without
              retyping a word.
            </p>
          </div>
          <div>
            <h3>A resume builder for US and Canadian jobs</h3>
            <p>
              Applying in North America? The same tool works as a{" "}
              <Link href="/resume-builder">free resume builder</Link>. Keep it
              to one or two pages, lead with quantified achievements and
              download a polished resume PDF ready to upload to any job board
              or applicant tracking system.
            </p>
            <p>
              Not sure which you need? Read{" "}
              <Link href="/guides/cv-vs-resume">CV vs resume: what&rsquo;s the difference</Link>{" "}
              or our step-by-step guide on{" "}
              <Link href="/guides/how-to-write-a-cv">how to write a CV</Link>.
            </p>
          </div>
          <div>
            <h3>Free, private, with no sign-up</h3>
            <p>
              Many CV builders let you write for free, then charge at download.
              CVBuilder Tool doesn&rsquo;t. Building, previewing and downloading
              your CV are all free, with no account and no watermark.
            </p>
            <p>
              Your details are saved in your own browser rather than on our
              servers, so your career history stays private.
            </p>
          </div>
        </div>
      </section>
      <section className="faq-section">
        <div className="section-heading">
          <span>COMMON QUESTIONS</span>
          <h2>Everything you need to know.</h2>
          <p>
            Simple answers about building and downloading your CV with CVBuilder Tool.
          </p>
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
          <Sparkles size={14} /> Your next chapter starts here
        </div>
        <h2>Make your first impression count.</h2>
        <p>Create a professional CV you’ll feel proud to send.</p>
        <Link href="/builder" className="button white">
          Build my CV — it’s free <ArrowRight size={17} />
        </Link>
      </section>
      <footer>
        <div className="footer-main">
          <span>
            <b>CVBuilder Tool</b> — Build a CV that opens doors.
          </span>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link href="/templates">Templates</Link>
            <Link href="/resume-builder">Resume Builder</Link>
            <Link href="/guides">CV Guides</Link>
            <Link href="/about">About</Link>
            <Link href="/builder">Builder</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© 2026 CVBuilder Tool. Your data stays yours.</small>
          <div className="store-links" aria-label="Download the CVBuilder Tool app">
            <a
              href="https://apps.apple.com/us/search?term=CVBuilder%20Tool"
              target="_blank"
              rel="noopener noreferrer"
              className="store-badge"
              aria-label="Download CVBuilder Tool on the App Store"
            >
              <svg
                className="store-icon store-icon-apple"
                viewBox="0 0 384 512"
                aria-hidden="true"
              >
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5c0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.7-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.8-89-61.6-91.9ZM261.4 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3Z" />
              </svg>
              <span>
                <small>Download on the</small>
                <strong>App Store</strong>
              </span>
            </a>
            <a
              href="https://play.google.com/store/search?q=CVBuilder%20Tool&amp;c=apps"
              target="_blank"
              rel="noopener noreferrer"
              className="store-badge"
              aria-label="Get CVBuilder Tool on Google Play"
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
                <small>GET IT ON</small>
                <strong>Google Play</strong>
              </span>
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
