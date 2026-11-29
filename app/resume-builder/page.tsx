import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Download, FileCheck2, LayoutTemplate, LockKeyhole, PencilLine, Zap } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { siteConfig } from "@/lib/site";

const title = "Free Resume Builder & Resume Maker (No Sign-Up)";
const description =
  "Build a professional resume for free. ATS-friendly resume templates, live preview and instant PDF download, with no account and no watermark.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["resume builder", "free resume builder", "resume maker", "resume", "resume templates", "ATS resume", "online resume builder", "make a resume"],
  alternates: { canonical: "/resume-builder" },
  openGraph: { title: `${title} | ${siteConfig.name}`, description, url: "/resume-builder" },
  twitter: { card: "summary_large_image", title, description },
};

const features = [
  { icon: <FileCheck2 />, title: "ATS-ready resumes", text: "Single-column templates that applicant tracking systems parse cleanly." },
  { icon: <Zap />, title: "Live resume preview", text: "Watch your resume update on the page as you type every line." },
  { icon: <LayoutTemplate />, title: "27 resume templates", text: "Modern, minimal, executive, creative and classic. Switch anytime." },
  { icon: <Download />, title: "Free PDF download", text: "No paywall at the end and no watermark on your finished resume." },
  { icon: <LockKeyhole />, title: "No account needed", text: "Your resume is saved in your browser, not on our servers." },
  { icon: <PencilLine />, title: "Guided sections", text: "Clear prompts for summary, experience, education and skills." },
];

const faqs = [
  {
    question: "Is this resume builder really free?",
    answer:
      "Yes. You can create, edit and download your resume as a PDF for free. There is no trial, no subscription and no watermark.",
  },
  {
    question: "Do I need to create an account to make a resume?",
    answer:
      "No. Open the builder and start typing. Your resume is saved automatically in your browser so you can come back to it later on the same device.",
  },
  {
    question: "Are the resume templates ATS-friendly?",
    answer:
      "Yes. Several templates use simple single-column layouts with standard headings, designed for reliable parsing by applicant tracking systems such as Workday, Greenhouse and Lever.",
  },
  {
    question: "How long should my resume be?",
    answer:
      "One page is ideal for students and people with under about 10 years of experience. Two pages is fine for experienced professionals. Only academic and research roles need a longer CV.",
  },
  {
    question: "Can I use the same tool to make a CV?",
    answer:
      "Yes. The same builder works as a CV maker for UK, European and international applications. Your details carry across every template.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: title,
      url: `${siteConfig.url}/resume-builder`,
      description,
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
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Resume Builder", item: `${siteConfig.url}/resume-builder` },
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

export default function ResumeBuilderPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <section className="page-hero">
        <span className="kicker">FREE RESUME BUILDER</span>
        <h1>Build a resume that gets you hired.</h1>
        <p>
          Make a professional, ATS-friendly resume in minutes. Pick a template,
          fill in guided sections and download a polished PDF, free and with no
          sign-up.
        </p>
        <div className="hero-actions">
          <Link href="/builder" className="button">
            Build my resume <ArrowRight size={17} />
          </Link>
          <Link href="/templates" className="text-link">
            Browse resume templates <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40, paddingBottom: 30 }}>
        <div className="section-heading">
          <span>WHY THIS RESUME MAKER</span>
          <h2>Everything a great resume needs.</h2>
          <p>A resume maker that handles layout and formatting, so you can focus on what you&rsquo;ve achieved.</p>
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

      <article className="about-content guide-body">
        <h2>How to make a resume in 3 steps</h2>
        <ol>
          <li>
            <strong>Add your details.</strong> Enter your contact information,
            a short summary, work history, education and skills. Each section
            has prompts so you never face a blank page.
          </li>
          <li>
            <strong>Choose a resume template.</strong> Start with an
            ATS-friendly layout for online applications, or pick a modern or
            creative design for networking and portfolios.
          </li>
          <li>
            <strong>Download your resume as a PDF.</strong> Export a crisp,
            print-ready file and upload it to job boards, company career sites
            or email it straight to a recruiter.
          </li>
        </ol>

        <h2>What to include on your resume</h2>
        <p>Recruiters spend only seconds on a first scan of a resume, so every section needs to earn its place:</p>
        <ul>
          <li><strong>Header:</strong> name, phone, professional email, city and state, and a LinkedIn or portfolio link.</li>
          <li><strong>Resume summary:</strong> two or three lines on who you are, your top skills and a standout result.</li>
          <li><strong>Work experience:</strong> most recent role first, with 3–5 bullet points per job that start with an action verb and include a number.</li>
          <li><strong>Education:</strong> degree, school and graduation year. Put it first if you&rsquo;re a student or recent graduate.</li>
          <li><strong>Skills:</strong> 6–12 hard skills and tools that match the job description.</li>
          <li><strong>Optional:</strong> certifications, projects, volunteering or languages, if they&rsquo;re relevant.</li>
        </ul>

        <h2>Resume tips that make a difference</h2>
        <ul>
          <li><strong>Tailor every resume.</strong> Mirror the keywords and job titles from each posting.</li>
          <li><strong>Show results, not duties.</strong> &ldquo;Cut onboarding time by 30%&rdquo; beats &ldquo;responsible for onboarding&rdquo;.</li>
          <li><strong>Keep it to one page</strong> unless you have 10+ years of directly relevant experience.</li>
          <li><strong>Skip the photo, age and full address.</strong> They aren&rsquo;t expected on US or Canadian resumes.</li>
          <li><strong>Proofread twice.</strong> A single typo can cost you an interview.</li>
        </ul>
        <p>
          Want more detail? Read our guides on{" "}
          <Link href="/guides/ats-friendly-cv">making your resume ATS-friendly</Link>,{" "}
          <Link href="/guides/cv-format">choosing the right format</Link> and{" "}
          <Link href="/guides/cv-vs-resume">the difference between a CV and a resume</Link>.
        </p>

        <h2>Resume builder FAQs</h2>
        <div className="faq-list guide-faqs">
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

        <div className="guide-cta">
          <h2>Start your resume now. It&rsquo;s free.</h2>
          <p>No account, no watermark, no paywall at download.</p>
          <Link href="/builder" className="button">
            Build my resume <ArrowRight size={16} />
          </Link>
        </div>
      </article>
    </main>
  );
}
