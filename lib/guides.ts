import type { Locale } from "./i18n";

export type Guide = {
  slug: string;
  title: string;
  /** Shorter heading used on cards and in the H1 when the SEO title is long. */
  headline: string;
  description: string;
  keywords: string[];
  category: string;
  published: string; // ISO date
  updated: string; // ISO date
  readingMinutes: number;
  /** Markdown body. Use ## for section headings (the page renders the H1). */
  body: string;
  faqs?: { question: string; answer: string }[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-write-a-cv",
    title: "How to Write a CV: Step-by-Step Guide with Examples",
    headline: "How to write a CV that gets interviews",
    description:
      "Learn how to write a CV step by step: what to include, how to structure each section, how long it should be, and the mistakes that cost interviews.",
    keywords: ["how to write a CV", "CV writing guide", "what to put on a CV", "CV structure", "CV tips"],
    category: "CV writing",
    published: "2026-11-29",
    updated: "2026-11-29",
    readingMinutes: 8,
    body: `
A CV (curriculum vitae) has one job: to convince a recruiter, in under a minute, that you are worth interviewing. It is not your life story. It is a focused, evidence-based argument that you can do the role you are applying for.

This guide walks through every section of a strong CV, in the order recruiters expect to read it.

## 1. Start with your contact details

Put these at the very top of the page:

- **Full name** – larger than the rest of the text, so it works as a title.
- **Job title or target role** – for example "Senior Product Designer" or "Graduate Civil Engineer".
- **Phone number and professional email address.**
- **Location** – city and country is enough. You don't need your full home address.
- **LinkedIn or portfolio link** – if it adds evidence of your work.

Leave out your date of birth, marital status, a photo (unless it's standard in your country) and national insurance or ID numbers. They take up space and can invite bias.

## 2. Write a short personal profile

A personal profile (also called a personal statement or professional summary) is three to four lines that sum up who you are, what you're good at and what you want next. Recruiters read it first, so tailor it to every application.

> *Product designer with 7+ years of experience turning complex B2B workflows into simple, intuitive tools. Led the redesign of an analytics platform used by 40,000 people, increasing weekly active use by 28%. Looking to lead design for a data-heavy SaaS product.*

See our full guide on [how to write a CV personal statement](/guides/cv-personal-statement) for more examples.

## 3. List your work experience

Work experience is the heart of your CV. List roles in **reverse-chronological order**, most recent first. For each role include:

- Job title, employer, location
- Start and end dates (month and year)
- Three to six bullet points describing what you achieved

The most common mistake is listing duties instead of results. Compare:

- ❌ *Responsible for managing social media accounts.*
- ✅ *Grew Instagram following from 4k to 31k in 12 months by launching a weekly creator series.*

Start each bullet with a strong action verb (led, built, reduced, launched, negotiated) and add a number wherever you can: revenue, time saved, team size, customers, percentages.

## 4. Add your education

If you have more than a few years of work experience, education goes **after** experience and can be brief: qualification, institution, dates and any honours.

If you are a student or recent graduate, put education **first** and expand it with relevant modules, a dissertation topic, projects or awards.

## 5. Highlight your key skills

Include a short skills section with 6–12 skills that match the job description. Group them if it helps scanning:

- **Technical:** Figma, SQL, Python, Salesforce
- **Languages:** English (native), Spanish (professional)
- **Certifications:** PRINCE2 Practitioner, Google Analytics

Only list skills you could comfortably discuss in an interview. Applicant tracking systems (ATS) search for these keywords, so mirror the exact wording the employer uses. Our [ATS-friendly CV guide](/guides/ats-friendly-cv) explains how.

## 6. Include optional sections only if they add value

Extra sections can strengthen a CV, but only when they're relevant to the role:

- Projects or portfolio highlights
- Volunteering and leadership
- Publications, talks or awards
- Professional memberships

Hobbies and interests are optional. Include them only if they show something useful, like captaining a sports team or running a technical blog.

## How long should a CV be?

For most people, **two pages** is the right length. Graduates and early-career candidates can usually fit everything on **one page**. Senior executives, academics and medical professionals may need more, but every line should still earn its place.

## Formatting rules that make a CV easy to read

- Use a clean, professional font at 10–12pt for body text.
- Keep margins consistent, roughly 1.5–2.5 cm.
- Use clear section headings and plenty of white space.
- Stick to one or two accent colours at most.
- Save and send as a **PDF** unless the employer asks for Word.

Read our guide to the [best CV format](/guides/cv-format) to choose between chronological, skills-based and combination layouts.

## Common CV mistakes to avoid

1. **Sending the same CV to every job.** Tailor your profile, skills and top bullets every time.
2. **Typos and grammar errors.** Read it aloud, or ask someone else to proofread it.
3. **Unexplained gaps.** A short line such as "Career break – caring responsibilities" is better than silence.
4. **Clichés with no proof.** "Hard-working team player" means nothing without an example.
5. **Overdesigned layouts.** Tables, text boxes and graphics can confuse ATS software.

## Build your CV in minutes

Once you know what to write, the fastest way to get it onto the page is with a builder that handles the formatting for you. CVBuilder Tool gives you guided sections, ATS-friendly templates and a live preview, and you can download a polished PDF for free with no sign-up.
`,
    faqs: [
      {
        question: "What should a CV include?",
        answer:
          "A CV should include your contact details, a short personal profile, work experience in reverse-chronological order, education and key skills. Optional sections such as projects, certifications or volunteering can be added if they are relevant to the role.",
      },
      {
        question: "How long should a CV be?",
        answer:
          "Most CVs should be two pages. Students and recent graduates can usually fit everything on one page, while senior, academic or medical CVs may be longer.",
      },
      {
        question: "Should I put a photo on my CV?",
        answer:
          "In the UK, US, Canada, Australia and Ireland you should not include a photo. In some European and Asian countries a photo is still common, so follow local norms for the country you are applying in.",
      },
    ],
  },
  {
    slug: "cv-vs-resume",
    title: "CV vs Resume: What's the Difference and Which Do You Need?",
    headline: "CV vs resume: what's the difference?",
    description:
      "CV or resume? Learn the key differences in length, content and purpose, which countries use which, and how to choose the right document for your application.",
    keywords: ["CV vs resume", "difference between CV and resume", "resume or CV", "what is a CV", "curriculum vitae meaning"],
    category: "Career basics",
    published: "2026-11-29",
    updated: "2026-11-29",
    readingMinutes: 5,
    body: `
"CV" and "resume" are often used as if they mean the same thing, and in many countries they do. But depending on where you are applying and what kind of job it is, the difference matters.

## The short answer

- **Resume:** a concise one- to two-page summary of your most relevant experience, tailored to a specific job. This is the standard for most jobs in the **US and Canada**.
- **CV (curriculum vitae):** in the **UK, Ireland, Europe, the Middle East, Africa, India and Asia-Pacific**, "CV" is the everyday word for the same tailored, two-page document.
- **Academic CV:** in the US and Canada, "CV" usually means a long, comprehensive record used for **academic, research and medical** roles. It can run to many pages.

So a UK "CV" and a US "resume" are close cousins. A US academic "CV" is a different document.

## CV vs resume at a glance

| | Resume (US/Canada) | CV (UK/Europe/international) | Academic CV |
|---|---|---|---|
| Typical length | 1–2 pages | 2 pages | 3+ pages |
| Tailored per job? | Yes | Yes | Lightly |
| Focus | Relevant achievements | Relevant achievements | Full academic record |
| Includes publications? | Rarely | Rarely | Always |
| Photo? | No | Varies by country | No |

## What goes on a resume

A resume is built for speed. Recruiters scan it in seconds, so it focuses tightly on the role:

- Contact details and a short summary
- Work experience with quantified achievements
- Education (brief)
- Skills and certifications

Anything that doesn't support the application gets cut.

## What goes on an academic CV

An academic CV is exhaustive rather than selective. As well as education and employment, it typically lists:

- Publications and conference presentations
- Research experience and grants
- Teaching experience
- Awards, fellowships and honours
- Professional memberships and service
- References

## Which one should you use?

Ask three questions:

1. **Where is the job?** In the US or Canada, use a resume unless the job is academic or research-based. Almost everywhere else, call it a CV.
2. **What kind of role is it?** Universities, research institutes, grant bodies and many medical positions expect an academic CV.
3. **What does the job ad say?** If the employer asks for a "CV" or a "resume", use their word, and their requested format.

## Can one document work for both?

For most non-academic jobs, yes. A clean, two-page, achievement-focused document works whether the employer calls it a CV or a resume. Just make sure it's tailored, easy to scan and [ATS-friendly](/guides/ats-friendly-cv).

CVBuilder Tool templates are designed to work as either, so you can switch styles without retyping anything and download a polished PDF in minutes.
`,
    faqs: [
      {
        question: "Is a CV the same as a resume?",
        answer:
          "In the UK, Europe and most of the world, a CV is the standard job application document and is equivalent to a US resume. In the US and Canada, a CV usually refers to a longer academic document used for research, teaching and medical roles.",
      },
      {
        question: "How long is a CV compared with a resume?",
        answer:
          "A resume is usually one to two pages. A UK-style CV is typically two pages. An academic CV can be three pages or longer because it lists publications, research and teaching experience in full.",
      },
    ],
  },
  {
    slug: "ats-friendly-cv",
    title: "How to Make an ATS-Friendly CV (2026 Checklist)",
    headline: "How to make an ATS-friendly CV",
    description:
      "What is an ATS and how does it read your CV? Follow this checklist on formatting, keywords, file types and section headings to make sure your CV gets seen by a human.",
    keywords: ["ATS friendly CV", "ATS CV", "applicant tracking system", "ATS resume tips", "beat the ATS"],
    category: "CV writing",
    published: "2026-11-29",
    updated: "2026-11-29",
    readingMinutes: 7,
    body: `
Most medium and large employers use an applicant tracking system (ATS) to collect, organise and search job applications. If the software can't read your CV properly, recruiters may never find it, however qualified you are.

The good news is that making your CV ATS-friendly is mostly about clarity, and clarity helps human readers too.

## What is an ATS?

An applicant tracking system is software that stores applications and helps recruiters manage hiring. Popular examples include Workday, Greenhouse, Lever, iCIMS, Taleo and SmartRecruiters. When you upload your CV, the ATS:

1. **Parses** it, pulling out your name, contact details, job titles, employers, dates, education and skills.
2. **Stores** that data in a searchable candidate profile.
3. Lets recruiters **search and filter** candidates by keywords, job titles, locations and qualifications.

Some systems also rank or score candidates against the job description. In every case, information the parser can't read is information the recruiter won't see.

## ATS-friendly formatting checklist

### Use a simple, single-column layout
Multi-column designs, tables and text boxes can cause parsers to read content out of order or skip it entirely. A clean single-column layout is the safest choice.

### Use standard section headings
Call your sections what the software expects: **Profile**, **Work Experience**, **Education**, **Skills**, **Certifications**. Creative headings like "Where I've Been" or "My Toolbox" may not be recognised.

### Don't put important information in headers or footers
Some systems ignore page headers and footers. Keep your name and contact details in the main body of the page.

### Avoid images, icons and graphics
Skill bars, logos, charts and icons can't be read by most parsers. Write "Advanced Excel" rather than showing four out of five stars.

### Use common fonts
Stick to widely available fonts such as Arial, Calibri, Helvetica, Georgia or similar clean sans-serif and serif typefaces.

### Write dates consistently
Use a clear, consistent format such as "Mar 2022 – Present" or "03/2022 – Present" for every role.

### Choose the right file type
A text-based **PDF** generated from a CV builder or word processor is read well by modern ATS. Never upload a scanned image or photo of your CV. If the job ad specifically asks for a .docx file, send one.

## How to use keywords without keyword stuffing

Recruiters search the ATS using terms from the job description, so your CV should use the same language.

1. **Read the job ad carefully** and highlight the hard skills, tools, certifications and job titles it mentions.
2. **Mirror the exact wording.** If the ad says "stakeholder management", don't only write "managing relationships".
3. **Include both acronyms and full terms** the first time: "Search Engine Optimisation (SEO)".
4. **Place keywords in context.** A bullet like *"Cut month-end close from 8 to 4 days by automating reconciliations in SQL"* is far stronger than a bare list.
5. **Don't stuff.** Hidden white text and keyword dumps are easy for recruiters to spot and can get you rejected.

## A quick ATS self-test

Copy all the text from your PDF and paste it into a plain text editor. If it comes out in a sensible order, with your name, sections, job titles and dates intact, an ATS will most likely parse it well too. If it's jumbled, simplify the layout.

## ATS-friendly doesn't have to mean boring

A clean structure, clear typography and a single accent colour can look modern and professional while staying fully machine-readable. CVBuilder Tool includes dedicated ATS-friendly templates built on simple, single-column layouts, so you can focus on the content and let the formatting take care of itself.
`,
    faqs: [
      {
        question: "What is an ATS-friendly CV?",
        answer:
          "An ATS-friendly CV is formatted so applicant tracking system software can correctly read and store its content. It typically uses a single-column layout, standard section headings, common fonts, no images or tables, and keywords that match the job description.",
      },
      {
        question: "Can an ATS read a PDF CV?",
        answer:
          "Yes. Modern applicant tracking systems read text-based PDFs well. Avoid scanned or image-based PDFs, and send a Word document only if the employer specifically asks for one.",
      },
      {
        question: "Do all companies use an ATS?",
        answer:
          "Not all, but most medium and large employers and recruitment agencies use some form of applicant tracking system. It is safest to format every CV so it can be parsed reliably.",
      },
    ],
  },
  {
    slug: "cv-format",
    title: "Best CV Format for 2026: Chronological, Skills-Based or Combination",
    headline: "Choosing the best CV format",
    description:
      "Compare the three main CV formats (reverse-chronological, skills-based and combination), with pros, cons and advice on which to choose for your situation.",
    keywords: ["CV format", "best CV format", "CV layout", "chronological CV", "skills based CV", "combination CV"],
    category: "CV writing",
    published: "2026-11-29",
    updated: "2026-11-29",
    readingMinutes: 6,
    body: `
The format of your CV decides what a recruiter notices first. Choose the right one and your strongest qualifications are impossible to miss. Choose the wrong one and they get buried.

There are three main CV formats. Here's how each works and who it suits.

## 1. Reverse-chronological CV

The reverse-chronological CV lists your work experience starting with your most recent role and working backwards. It is by far the most common format, and the one most recruiters prefer.

**Structure:** Contact details → Profile → Work experience → Education → Skills

**Best for:**
- Anyone with a steady work history in their field
- Candidates progressing up a clear career ladder
- Most applications, most of the time

**Pros:** familiar to recruiters, easy to scan, works reliably with applicant tracking systems.
**Cons:** makes employment gaps and frequent job changes more visible.

## 2. Skills-based (functional) CV

A skills-based CV groups your experience under key skill headings, such as "Project Management" or "Client Relations", rather than by job. Employment history is reduced to a short list near the end.

**Structure:** Contact details → Profile → Key skills with examples → Brief employment history → Education

**Best for:**
- Career changers with transferable skills
- People returning to work after a long break
- Candidates whose experience comes from varied freelance or contract work

**Pros:** puts transferable strengths front and centre.
**Cons:** some recruiters are suspicious of it because it can hide gaps, and it gives less context about where and when skills were used.

## 3. Combination (hybrid) CV

A combination CV opens with a strong skills or key achievements section, then follows with a full reverse-chronological work history. It gives you the best of both formats.

**Structure:** Contact details → Profile → Key skills / achievements → Work experience → Education

**Best for:**
- Experienced professionals with a broad range of skills
- Career changers who still have relevant work history
- Technical roles where specific tools and certifications matter

**Pros:** highlights skills while keeping the timeline recruiters trust.
**Cons:** can get long, so stay disciplined about length.

## Which CV format should you choose?

| Your situation | Recommended format |
|---|---|
| Steady career in the same field | Reverse-chronological |
| Student or recent graduate | Reverse-chronological, with education first |
| Changing careers | Combination (or skills-based) |
| Returning after a career break | Combination |
| Senior or technical specialist | Combination |

If in doubt, choose **reverse-chronological**. It's what recruiters expect, and it's the most reliable format for [ATS software](/guides/ats-friendly-cv).

## CV layout tips that apply to every format

- **Length:** one page for graduates, two pages for most people.
- **Font:** a clean font at 10–12pt for body text, 14–16pt for headings.
- **Margins:** 1.5–2.5 cm on all sides.
- **White space:** leave room between sections so the eye can move easily.
- **Consistency:** use the same date format, bullet style and heading style throughout.
- **File type:** send a PDF unless asked otherwise.

## Get the format right automatically

CVBuilder Tool templates handle layout, spacing and typography for you, across ATS-friendly, modern, executive, minimal, creative and classic styles. Enter your details once, switch templates freely to compare formats, and download the version that fits.
`,
    faqs: [
      {
        question: "What is the best CV format?",
        answer:
          "The reverse-chronological format is the best choice for most people because recruiters are familiar with it and it works reliably with applicant tracking systems. Career changers and people with gaps may benefit from a combination format.",
      },
      {
        question: "Should I use a skills-based CV?",
        answer:
          "A skills-based CV can help career changers or people returning to work, but many recruiters prefer to see a clear timeline. A combination CV, which pairs a skills section with a full work history, is often a safer option.",
      },
    ],
  },
  {
    slug: "cv-personal-statement",
    title: "How to Write a CV Personal Statement (With 8 Examples)",
    headline: "How to write a CV personal statement",
    description:
      "Write a CV personal statement that makes recruiters keep reading. A simple four-part formula, eight examples for different careers, and mistakes to avoid.",
    keywords: ["CV personal statement", "CV profile", "personal statement examples", "professional summary", "CV summary"],
    category: "CV writing",
    published: "2026-11-29",
    updated: "2026-11-29",
    readingMinutes: 6,
    body: `
Your personal statement is the first thing a recruiter reads on your CV, and often the thing that decides whether they read the rest. In three or four lines it needs to say who you are, what you offer and what you want.

## What is a CV personal statement?

A CV personal statement (also called a profile, personal profile or professional summary) is a short paragraph at the top of your CV, directly under your contact details. It summarises your experience, your strongest skills and your career goal, tailored to the job you're applying for.

## How long should it be?

Aim for **50–150 words**, which is usually three to five lines. Anything longer stops being a summary.

## A simple four-part formula

1. **Who you are:** your professional identity and experience level.
2. **What you're good at:** two or three skills or areas of expertise that match the job.
3. **Proof:** one standout, ideally quantified, achievement.
4. **What you want:** the kind of role or contribution you're looking for.

## Personal statement examples

### Graduate
> *Recent Economics graduate (First Class Honours) from the University of Leeds with strong analytical and data visualisation skills developed through a dissertation on regional housing markets. Completed a 10-week internship at a fintech start-up, building dashboards used weekly by the leadership team. Seeking a graduate analyst role where I can turn data into clear business decisions.*

### Software engineer
> *Backend engineer with 6 years' experience building scalable APIs in Go and Python. Led the migration of a monolith to event-driven microservices, cutting p95 latency by 40% and infrastructure costs by £120k a year. Looking to join a product-focused team solving hard distributed systems problems.*

### Nurse
> *Compassionate NMC-registered nurse with 5 years' experience on busy acute medical wards. Skilled in patient assessment, medication management and mentoring student nurses. Recognised with a Trust excellence award for improving discharge planning. Seeking a Band 6 role in acute care.*

### Teacher
> *Enthusiastic secondary school English teacher with 4 years' experience across KS3–KS5. Raised GCSE pass rates in my department from 68% to 81% through targeted intervention groups. Keen to take on a Head of Year role in a supportive, ambitious school.*

### Marketing manager
> *Data-driven marketing manager with 8 years' B2B SaaS experience across demand generation, content and paid media. Built a pipeline engine that generated £3.2M in qualified opportunities in 2025. Looking to lead a growth team at a scaling software company.*

### Career changer
> *Former hospitality manager moving into project management, with 7 years' experience running teams of up to 25 and delivering events on tight budgets and deadlines. Recently completed PRINCE2 Foundation certification. Seeking a junior project coordinator role where organisation and stakeholder skills make an immediate impact.*

### Customer service
> *Friendly, solutions-focused customer service advisor with 3 years' experience in high-volume contact centres. Consistently exceeded CSAT targets (96% average) while handling 60+ calls a day. Looking for a team leader position in a customer-first business.*

### Returning to work
> *Experienced HR generalist returning to work after a three-year career break raising a family. Brings 6 years' experience in employee relations, recruitment and policy development, with a recently refreshed CIPD Level 5 qualification. Seeking a part-time HR advisor role.*

## First person or third person?

Either works, as long as you're consistent. Many people write in a "telegraphic" first person that drops the "I": *"Experienced nurse with…"* rather than *"I am an experienced nurse with…"*. It's concise and reads naturally.

## Mistakes to avoid

- **Clichés without evidence.** "Hard-working", "passionate" and "team player" mean little on their own.
- **Being generic.** If your statement could apply to any job, it won't stand out for this one.
- **Focusing only on what you want.** Lead with what you offer the employer.
- **Writing too much.** If it's longer than five lines, trim it.

## Put it into practice

Write your personal statement last, after the rest of your CV. By then you'll know your strongest achievements and can pick the best one to lead with. In CVBuilder Tool, your profile appears in the live preview as you type, so you can see straight away how it reads at the top of the page.
`,
    faqs: [
      {
        question: "How long should a CV personal statement be?",
        answer:
          "A CV personal statement should be around 50 to 150 words, or three to five lines. It is a summary, so keep it brief and focused on the job you are applying for.",
      },
      {
        question: "Should a CV personal statement be in first or third person?",
        answer:
          "Either is acceptable if you are consistent. Many people use a concise first person that drops the word 'I', for example 'Experienced nurse with five years on acute wards'.",
      },
    ],
  },
];

export type GuideSlug = "how-to-write-a-cv" | "cv-vs-resume" | "ats-friendly-cv" | "cv-format" | "cv-personal-statement";

/** The parts of a guide that are translated; dates, slug and reading time come from the English original. */
export type GuideText = Pick<Guide, "title" | "headline" | "description" | "keywords" | "category" | "body" | "faqs">;
export type GuideTranslations = Record<GuideSlug, GuideText>;

const translations: Record<Exclude<Locale, "en">, () => Promise<GuideTranslations>> = {
  zh: () => import("./guide-translations/zh").then((m) => m.default),
  hi: () => import("./guide-translations/hi").then((m) => m.default),
  es: () => import("./guide-translations/es").then((m) => m.default),
  fr: () => import("./guide-translations/fr").then((m) => m.default),
  ar: () => import("./guide-translations/ar").then((m) => m.default),
  de: () => import("./guide-translations/de").then((m) => m.default),
};

/** All guides in the given language, in the same order as the English list. */
export async function getGuides(locale: Locale = "en"): Promise<Guide[]> {
  if (locale === "en") return guides;
  const t = await translations[locale]();
  return guides.map((g) => ({ ...g, ...t[g.slug as GuideSlug] }));
}

export async function getGuide(slug: string, locale: Locale = "en") {
  return (await getGuides(locale)).find((g) => g.slug === slug);
}
