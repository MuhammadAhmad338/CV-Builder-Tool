"use client"
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import {
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Eye,
  FileText,
  FolderKanban,
  GraduationCap,
  LayoutTemplate,
  LoaderCircle,
  PenLine,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  UserRound,
  Wrench
} from "lucide-react";
import { useCV } from "@/components/CVProvider";
import CVPreview from "./CVPreview";
import {
  emptyCertification,
  emptyEducation,
  emptyExperience,
  emptyProject,
  templateIds,
} from "@/lib/cv-types";
import { BrandIcon } from "@/components/SiteHeader";
import AIChat from "./AIChat";
import { LanguageSwitcher } from "@/components/SiteHeader";
import { useI18n } from "@/components/I18nProvider";
import { format } from "@/lib/dictionaries";
import { cvLocale } from "@/lib/i18n";

function PdfLoading() {
  const { dict } = useI18n();
  return (
    <button className="button builder-download" disabled aria-label={dict.builder.preparing}>
      <LoaderCircle className="spin" size={16} />
      {dict.builder.preparing}
    </button>
  );
}

const PdfButton = dynamic(() => import("./PdfButton"), {
  ssr: false,
  loading: () => <PdfLoading />,
});
type FieldProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  wide?: boolean;
  required?: boolean;
};

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  wide,
  required,
}: FieldProps) {
  return (
    <label className={wide ? "field wide" : "field"}>
      <span>
        {label}
        {required && <b>*</b>}
      </span>
      {type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
        />
      )}
    </label>
  );
}

const navItems = [
  { id: "personal", icon: UserRound },
  { id: "summary", icon: FileText },
  { id: "experience", icon: BriefcaseBusiness },
  { id: "education", icon: GraduationCap },
  { id: "skills", icon: Wrench },
  { id: "projects", icon: FolderKanban },
  { id: "certifications", icon: Award },
] as const;

type SectionId = (typeof navItems)[number]["id"];

export default function BuilderApp() {
  const { data, setData, reset, hydrated } = useCV();
  const { dict, locale, href } = useI18n();
  const t = dict.builder;
  const f = t.fields;
  const nav = navItems.map((x) => ({ ...x, title: t.nav[x.id] }));
  const [active, setActive] = useState<SectionId>("personal");
  const [mobilePreview, setMobilePreview] = useState(false);

  const personal = (key: string, value: string) =>
    setData((d) => ({ ...d, personal: { ...d.personal, [key]: value } }));

  const updateList = (
    key: "experiences" | "education" | "projects" | "certifications",
    id: string,
    field: string,
    value: string | boolean,
  ) =>
    setData((d) => {
      if (key === "experiences")
        return {
          ...d,
          experiences: d.experiences.map((x) =>
            x.id === id ? { ...x, [field]: value } : x,
          ),
        };
      if (key === "education")
        return {
          ...d,
          education: d.education.map((x) =>
            x.id === id ? { ...x, [field]: value } : x,
          ),
        };
      if (key === "projects")
        return {
          ...d,
          projects: d.projects.map((x) =>
            x.id === id ? { ...x, [field]: value } : x,
          ),
        };
      return {
        ...d,
        certifications: d.certifications.map((x) =>
          x.id === id ? { ...x, [field]: value } : x,
        ),
      };
    });
  
    const remove = (
    key: "experiences" | "education" | "projects" | "certifications",
    id: string,
  ) => setData((d) => ({ ...d, [key]: d[key].filter((x) => x.id !== id) }));
  if (!hydrated)
    return (
      <div className="builder-loading">
        <Sparkles className="spin" /> {t.loading}
      </div>
    );
  
    return (
    <div className="builder-shell">
      <header className="builder-bar">
        <Link href={href("/")} className="logo">
          <BrandIcon />
          CVBuilder Tool
        </Link>
        <div className="doc-title">
          <b>
            {data.personal.fullName
              ? format(t.docTitle, { name: data.personal.fullName })
              : t.untitled}
          </b>
          <small>
            <Check size={12} /> {t.savedLocally}
          </small>
        </div>
        <div className="bar-actions">
          <LanguageSwitcher />
          <button
            className="reset"
            onClick={() =>
              confirm(t.resetConfirm) && reset()
            }
            title={t.reset}
            aria-label={t.reset}
          >
            <RotateCcw size={16} />
          </button>
          <button
            className="preview-toggle"
            onClick={() => setMobilePreview(!mobilePreview)}
            aria-pressed={mobilePreview}
          >
            {mobilePreview ? (
              <>
                <PenLine size={16} />
                {t.edit}
              </>
            ) : (
              <>
                <Eye size={16} />
                {t.preview}
              </>
            )}
          </button>
          <PdfButton />
        </div>
      </header>
      <main
        className={mobilePreview ? "builder-main show-preview" : "builder-main"}
      >
        <aside className="builder-nav">
          <small>{t.sections}</small>
          {nav.map(({ id, title, icon: Icon }, i) => (
            <button
              key={id}
              className={active === id ? "active" : ""}
              onClick={() => setActive(id)}
              aria-label={title}
              title={title}
              aria-current={active === id ? "step" : undefined}
            >
              <span>{i + 1}</span>
              <Icon size={16} />
              {title}
            </button>
          ))}
          <div className="builder-tip">
            <Sparkles size={16} />
            <b>{t.tipTitle}</b>
            <p>{t.tipText}</p>
          </div>
        </aside>
        <section className="editor">
          <div className="editor-head">
            <span>{format(t.step, { n: nav.findIndex((x) => x.id === active) + 1, total: nav.length })}</span>
            <h1>{nav.find((x) => x.id === active)?.title}</h1>
            <p>{t.help[active]}</p>
          </div>
          <div className="editor-fields">
            {active === "personal" && (
              <div className="form-grid">
                <Field
                  label={f.fullName}
                  value={data.personal.fullName}
                  onChange={(v) => personal("fullName", v)}
                  required
                />
                <Field
                  label={f.title}
                  value={data.personal.title}
                  onChange={(v) => personal("title", v)}
                  required
                />
                <Field
                  label={f.email}
                  type="email"
                  value={data.personal.email}
                  onChange={(v) => personal("email", v)}
                />
                <Field
                  label={f.phone}
                  type="tel"
                  value={data.personal.phone}
                  onChange={(v) => personal("phone", v)}
                />
                <Field
                  label={f.location}
                  value={data.personal.location}
                  onChange={(v) => personal("location", v)}
                />
                <Field
                  label={f.linkedin}
                  value={data.personal.linkedin}
                  onChange={(v) => personal("linkedin", v)}
                />
                <Field
                  label={f.github}
                  value={data.personal.github}
                  onChange={(v) => personal("github", v)}
                />
                <Field
                  label={f.website}
                  value={data.personal.website}
                  onChange={(v) => personal("website", v)}
                />
              </div>
            )}
            {active === "summary" && (
              <div className="form-grid">
                <Field
                  wide
                  label={f.summary}
                  type="textarea"
                  value={data.summary}
                  onChange={(v) => setData((d) => ({ ...d, summary: v }))}
                  placeholder={f.summaryPlaceholder}
                />
                <small className="char-count">
                  {format(f.characters, { n: data.summary.length })}
                </small>
              </div>
            )}
            {active === "experience" && (
              <Repeat
                title={t.addExperience}
                onAdd={() =>
                  setData((d) => ({
                    ...d,
                    experiences: [...d.experiences, emptyExperience()],
                  }))
                }
              >
                {data.experiences.map((x, i) => (
                  <Entry
                    key={x.id}
                    title={x.role || format(t.experienceN, { n: i + 1 })}
                    onRemove={() => remove("experiences", x.id)}
                  >
                    <Field
                      label={f.jobTitle}
                      value={x.role}
                      onChange={(v) =>
                        updateList("experiences", x.id, "role", v)
                      }
                    />
                    <Field
                      label={f.company}
                      value={x.company}
                      onChange={(v) =>
                        updateList("experiences", x.id, "company", v)
                      }
                    />
                    <Field
                      label={f.location}
                      value={x.location}
                      onChange={(v) =>
                        updateList("experiences", x.id, "location", v)
                      }
                    />
                    <Field
                      label={f.start}
                      type="month"
                      value={x.start}
                      onChange={(v) =>
                        updateList("experiences", x.id, "start", v)
                      }
                    />
                    <Field
                      label={f.end}
                      type="month"
                      value={x.end}
                      onChange={(v) =>
                        updateList("experiences", x.id, "end", v)
                      }
                    />
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={x.current}
                        onChange={(e) =>
                          updateList(
                            "experiences",
                            x.id,
                            "current",
                            e.target.checked,
                          )
                        }
                      />
                      {f.current}
                    </label>
                    <Field
                      wide
                      label={f.achievements}
                      type="textarea"
                      value={x.description}
                      onChange={(v) =>
                        updateList("experiences", x.id, "description", v)
                      }
                    />
                  </Entry>
                ))}
              </Repeat>
            )}
            {active === "education" && (
              <Repeat
                title={t.addEducation}
                onAdd={() =>
                  setData((d) => ({
                    ...d,
                    education: [...d.education, emptyEducation()],
                  }))
                }
              >
                {data.education.map((x, i) => (
                  <Entry
                    key={x.id}
                    title={x.degree || format(t.educationN, { n: i + 1 })}
                    onRemove={() => remove("education", x.id)}
                  >
                    <Field
                      label={f.degree}
                      value={x.degree}
                      onChange={(v) =>
                        updateList("education", x.id, "degree", v)
                      }
                    />
                    <Field
                      label={f.institution}
                      value={x.institution}
                      onChange={(v) =>
                        updateList("education", x.id, "institution", v)
                      }
                    />
                    <Field
                      label={f.location}
                      value={x.location}
                      onChange={(v) =>
                        updateList("education", x.id, "location", v)
                      }
                    />
                    <Field
                      label={f.start}
                      type="month"
                      value={x.start}
                      onChange={(v) =>
                        updateList("education", x.id, "start", v)
                      }
                    />
                    <Field
                      label={f.end}
                      type="month"
                      value={x.end}
                      onChange={(v) => updateList("education", x.id, "end", v)}
                    />
                    <Field
                      wide
                      label={f.description}
                      type="textarea"
                      value={x.description}
                      onChange={(v) =>
                        updateList("education", x.id, "description", v)
                      }
                    />
                  </Entry>
                ))}
              </Repeat>
            )}
            {active === "skills" && (
              <Skills
                skills={data.skills}
                onChange={(skills) => setData((d) => ({ ...d, skills }))}
              />
            )}
            {active === "projects" && (
              <Repeat
                title={t.addProject}
                onAdd={() =>
                  setData((d) => ({
                    ...d,
                    projects: [...d.projects, emptyProject()],
                  }))
                }
              >
                {data.projects.map((x, i) => (
                  <Entry
                    key={x.id}
                    title={x.name || format(t.projectN, { n: i + 1 })}
                    onRemove={() => remove("projects", x.id)}
                  >
                    <Field
                      label={f.projectName}
                      value={x.name}
                      onChange={(v) => updateList("projects", x.id, "name", v)}
                    />
                    <Field
                      label={f.technologies}
                      value={x.technologies}
                      onChange={(v) =>
                        updateList("projects", x.id, "technologies", v)
                      }
                    />
                    <Field
                      label={f.projectUrl}
                      type="url"
                      value={x.url}
                      onChange={(v) => updateList("projects", x.id, "url", v)}
                    />
                    <Field
                      label={f.githubUrl}
                      type="url"
                      value={x.github}
                      onChange={(v) =>
                        updateList("projects", x.id, "github", v)
                      }
                    />
                    <Field
                      wide
                      label={f.description}
                      type="textarea"
                      value={x.description}
                      onChange={(v) =>
                        updateList("projects", x.id, "description", v)
                      }
                    />
                  </Entry>
                ))}
              </Repeat>
            )}
            {active === "certifications" && (
              <Repeat
                title={t.addCertification}
                onAdd={() =>
                  setData((d) => ({
                    ...d,
                    certifications: [...d.certifications, emptyCertification()],
                  }))
                }
              >
                {data.certifications.map((x, i) => (
                  <Entry
                    key={x.id}
                    title={x.name || format(t.certificationN, { n: i + 1 })}
                    onRemove={() => remove("certifications", x.id)}
                  >
                    <Field
                      label={f.certName}
                      value={x.name}
                      onChange={(v) =>
                        updateList("certifications", x.id, "name", v)
                      }
                    />
                    <Field
                      label={f.organization}
                      value={x.organization}
                      onChange={(v) =>
                        updateList("certifications", x.id, "organization", v)
                      }
                    />
                    <Field
                      label={f.date}
                      type="month"
                      value={x.date}
                      onChange={(v) =>
                        updateList("certifications", x.id, "date", v)
                      }
                    />
                    <Field
                      label={f.credentialUrl}
                      type="url"
                      value={x.url}
                      onChange={(v) =>
                        updateList("certifications", x.id, "url", v)
                      }
                    />
                  </Entry>
                ))}
              </Repeat>
            )}
          </div>
          <div className="editor-next">
            <button
              onClick={() => {
                const i = nav.findIndex((x) => x.id === active);
                if (i < nav.length - 1) setActive(nav[i + 1].id);
              }}
            >
              {t.next} <span className="arrow">→</span>
            </button>
          </div>
        </section>
        <section className="preview-pane">
          <div className="preview-toolbar">
            <b>{t.livePreview}</b>
            <div>
              {templateIds.map((id) => (
                <button
                  className={data.template === id ? "active" : ""}
                  key={id}
                  title={format(t.templateTitle, { name: id })}
                  onClick={() => setData((d) => ({ ...d, template: id }))}
                >
                  {id}
                </button>
              ))}
            </div>
            <LayoutTemplate size={16} />
          </div>
          <div className="page-wrap">
            <CVPreview data={data} lang={cvLocale(locale)} />
          </div>
        </section>
      </main>
      <AIChat cv={data} />
    </div>
  );
}


function Repeat({
  title,
  onAdd,
  children,
}: {
  title: string;
  onAdd: () => void;
  children: React.ReactNode;
}) {

  return (
    <div className="repeat-list">
      {children}
      <button className="add-button" onClick={onAdd}>
        <Plus size={16} />
        {title}
      </button>
    </div>
  );
}

function Entry({
  title,
  onRemove,
  children,
}: {
  title: string;
  onRemove: () => void;
  children: React.ReactNode;
}) {
  const { dict } = useI18n();
  return (
    <div className="entry-form">
      <div className="entry-title">
        <b>{title}</b>
        <span>
          <ChevronDown size={16} />
          <button onClick={onRemove} aria-label={dict.builder.removeEntry}>
            <Trash2 size={15} />
          </button>
        </span>
      </div>
      <div className="form-grid">{children}</div>
    </div>
  );
}

function Skills({
  skills,
  onChange,
}: {
  skills: string[];
  onChange: (x: string[]) => void;
}) {
  const [value, setValue] = useState("");
  const { dict } = useI18n();
  const t = dict.builder;
  return (
    <div>
      <div className="skill-input">
        <input
          value={value}
          placeholder={t.skillPlaceholder}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && value.trim()) {
              e.preventDefault();
              onChange([...skills, value.trim()]);
              setValue("");
            }
          }}
        />
        <button
          onClick={() => {
            if (value.trim()) {
              onChange([...skills, value.trim()]);
              setValue("");
            }
          }}
        >
          {t.add}
        </button>
      </div>
      <div className="skill-chips">
        {skills.map((x, i) => (
          <button
            key={`${x}-${i}`}
            onClick={() => onChange(skills.filter((_, j) => j !== i))}
          >
            {x}
            <span>×</span>
          </button>
        ))}
      </div>
      <p className="field-note">
        {t.skillNote}
      </p>
    </div>
  );
}
