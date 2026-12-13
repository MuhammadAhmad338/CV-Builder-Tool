import {
  CVData,
  CvLang,
  cvLabels,
  formatMonth,
  sectionTitles,
} from "@/lib/cv-types";

const displayLink = (value: string) => {
  const clean = value.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return clean.length > 36 ? `${clean.slice(0, 33)}...` : clean;
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="cv-section">
    <h2>{title}</h2>
    {children}
  </section>
);

export default function CVPreview({
  data,
  lang = "en",
}: {
  data: CVData;
  lang?: CvLang;
}) {
  
  const p = data.personal;
  const t = sectionTitles(data.template, lang);
  const l = cvLabels(lang);
  const date = (v: string) => formatMonth(v, lang);
  const links = [p.email, p.phone, p.location, p.linkedin, p.github, p.website]
    .filter(Boolean)
    .map(displayLink);

  return (
    <article
      className={`cv-page cv-${data.template}`}
      id="cv-document"
      lang={lang}
      dir="ltr"
    >
      <header className="cv-head">
        <h1>{p.fullName || l.yourName}</h1>
        <h3>{p.title || l.professionalTitle}</h3>
        <div>
          {links.map((x, i) => (
            <span key={x}>
              {i > 0 && <b>•</b>}
              {x}
            </span>
          ))}
        </div>
      </header>
      {data.summary && (
        <Section title={t.summary}>
          <p>{data.summary}</p>
        </Section>
      )}
      {!!data.experiences.length && (
        <Section title={t.experience}>
          {data.experiences.map((x) => (
            <div className="cv-entry" key={x.id}>
              <div>
                <h3>{x.role || l.role}</h3>
                <time>
                  {date(x.start)} {x.start && "—"}{" "}
                  {x.current ? l.present : date(x.end)}
                </time>
              </div>
              <h4>
                {x.company}
                {x.location && ` · ${x.location}`}
              </h4>
              <p>{x.description}</p>
            </div>
          ))}
        </Section>
      )}
      {!!data.education.length && (
        <Section title={t.education}>
          {data.education.map((x) => (
            <div className="cv-entry" key={x.id}>
              <div>
                <h3>{x.degree || l.degree}</h3>
                <time>
                  {date(x.start)} {x.start && "—"} {date(x.end)}
                </time>
              </div>
              <h4>
                {x.institution}
                {x.location && ` · ${x.location}`}
              </h4>
              <p>{x.description}</p>
            </div>
          ))}
        </Section>
      )}
      {!!data.skills.length && (
        <Section title={t.skills}>
          <div className="cv-skills">
            {data.skills.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </Section>
      )}
      {!!data.projects.length && (
        <Section title={t.projects}>
          {data.projects.map((x) => (
            <div className="cv-entry" key={x.id}>
              <div>
                <h3>{x.name || l.project}</h3>
                <time>{displayLink(x.url || x.github)}</time>
              </div>
              <p>{x.description}</p>
              {x.technologies && <small>{x.technologies}</small>}
            </div>
          ))}
        </Section>
      )}
      {!!data.certifications.length && (
        <Section title={t.certifications}>
          {data.certifications.map((x) => (
            <div className="cv-entry compact" key={x.id}>
              <div>
                <h3>{x.name || l.certification}</h3>
                <time>{date(x.date)}</time>
              </div>
              <h4>{x.organization}</h4>
            </div>
          ))}
        </Section>
      )}
    </article>
  );
}
