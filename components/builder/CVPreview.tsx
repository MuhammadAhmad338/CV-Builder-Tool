import { CVData, sectionTitles } from "@/lib/cv-types";
const date = (value: string) => { if (!value) return ""; const [y, m] = value.split("-"); return new Date(Number(y), Number(m) - 1).toLocaleString("en", { month: "short", year: "numeric" }); };
const displayLink = (value: string) => { const clean = value.replace(/^https?:\/\//, "").replace(/\/$/, ""); return clean.length > 36 ? `${clean.slice(0, 33)}...` : clean; };
const Section = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="cv-section"><h2>{title}</h2>{children}</section>;
export default function CVPreview({ data }: { data: CVData }) {
  const p = data.personal; const t = sectionTitles(data.template); const links = [p.email, p.phone, p.location, p.linkedin, p.github, p.website].filter(Boolean).map(displayLink);
  return <article className={`cv-page cv-${data.template}`} id="cv-document"><header className="cv-head"><h1>{p.fullName || "Your name"}</h1><h3>{p.title || "Professional title"}</h3><div>{links.map((x, i) => <span key={x}>{i > 0 && <b>•</b>}{x}</span>)}</div></header>
    {data.summary && <Section title={t.summary}><p>{data.summary}</p></Section>}
    {!!data.experiences.length && <Section title={t.experience}>{data.experiences.map(x => <div className="cv-entry" key={x.id}><div><h3>{x.role || "Role"}</h3><time>{date(x.start)} {x.start && "—"} {x.current ? "Present" : date(x.end)}</time></div><h4>{x.company}{x.location && ` · ${x.location}`}</h4><p>{x.description}</p></div>)}</Section>}
    {!!data.education.length && <Section title={t.education}>{data.education.map(x => <div className="cv-entry" key={x.id}><div><h3>{x.degree || "Degree"}</h3><time>{date(x.start)} {x.start && "—"} {date(x.end)}</time></div><h4>{x.institution}{x.location && ` · ${x.location}`}</h4><p>{x.description}</p></div>)}</Section>}
    {!!data.skills.length && <Section title={t.skills}><div className="cv-skills">{data.skills.map(x => <span key={x}>{x}</span>)}</div></Section>}
    {!!data.projects.length && <Section title={t.projects}>{data.projects.map(x => <div className="cv-entry" key={x.id}><div><h3>{x.name || "Project"}</h3><time>{displayLink(x.url || x.github)}</time></div><p>{x.description}</p>{x.technologies && <small>{x.technologies}</small>}</div>)}</Section>}
    {!!data.certifications.length && <Section title={t.certifications}>{data.certifications.map(x => <div className="cv-entry compact" key={x.id}><div><h3>{x.name || "Certification"}</h3><time>{date(x.date)}</time></div><h4>{x.organization}</h4></div>)}</Section>}
  </article>;
}
