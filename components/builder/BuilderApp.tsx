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
  PenLine,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  UserRound,
  Wrench,
} from "lucide-react";
import { useCV } from "@/components/CVProvider";
import CVPreview from "./CVPreview";
import {
  emptyCertification,
  emptyEducation,
  emptyExperience,
  emptyProject,
} from "@/lib/cv-types";
import { BrandIcon } from "@/components/SiteHeader";
import AIChat from "./AIChat";
const PdfButton = dynamic(() => import("./PdfButton"), {
  ssr: false,
  loading: () => (
    <button className="button builder-download" disabled>
      Preparing…
    </button>
  ),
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
const nav = [
  { id: "personal", title: "Personal details", icon: UserRound },
  { id: "summary", title: "Professional summary", icon: FileText },
  { id: "experience", title: "Experience", icon: BriefcaseBusiness },
  { id: "education", title: "Education", icon: GraduationCap },
  { id: "skills", title: "Skills", icon: Wrench },
  { id: "projects", title: "Projects", icon: FolderKanban },
  { id: "certifications", title: "Certifications", icon: Award },
];
export default function BuilderApp() {
  const { data, setData, reset, hydrated } = useCV();
  const [active, setActive] = useState("personal");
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
        <Sparkles className="spin" /> Loading your workspace…
      </div>
    );
  
    return (
    <div className="builder-shell">
      <header className="builder-bar">
        <Link href="/" className="logo">
          <BrandIcon />
          CVBuilder Tool
        </Link>
        <div className="doc-title">
          <b>
            {data.personal.fullName
              ? `${data.personal.fullName}’s CV`
              : "Untitled CV"}
          </b>
          <small>
            <Check size={12} /> Saved locally
          </small>
        </div>
        <div className="bar-actions">
          <button
            className="reset"
            onClick={() =>
              confirm("Reset your CV to the sample content?") && reset()
            }
            title="Reset CV"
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
                Edit
              </>
            ) : (
              <>
                <Eye size={16} />
                Preview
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
          <small>CV SECTIONS</small>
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
            <b>Quick tip</b>
            <p>Keep your CV concise. One page is ideal for most roles.</p>
          </div>
        </aside>
        <section className="editor">
          <div className="editor-head">
            <span>STEP {nav.findIndex((x) => x.id === active) + 1} OF 7</span>
            <h1>{nav.find((x) => x.id === active)?.title}</h1>
            <p>{sectionHelp[active]}</p>
          </div>
          <div className="editor-fields">
            {active === "personal" && (
              <div className="form-grid">
                <Field
                  label="Full name"
                  value={data.personal.fullName}
                  onChange={(v) => personal("fullName", v)}
                  required
                />
                <Field
                  label="Professional title"
                  value={data.personal.title}
                  onChange={(v) => personal("title", v)}
                  required
                />
                <Field
                  label="Email address"
                  type="email"
                  value={data.personal.email}
                  onChange={(v) => personal("email", v)}
                />
                <Field
                  label="Phone number"
                  type="tel"
                  value={data.personal.phone}
                  onChange={(v) => personal("phone", v)}
                />
                <Field
                  label="Location"
                  value={data.personal.location}
                  onChange={(v) => personal("location", v)}
                />
                <Field
                  label="LinkedIn"
                  value={data.personal.linkedin}
                  onChange={(v) => personal("linkedin", v)}
                />
                <Field
                  label="GitHub"
                  value={data.personal.github}
                  onChange={(v) => personal("github", v)}
                />
                <Field
                  label="Portfolio website"
                  value={data.personal.website}
                  onChange={(v) => personal("website", v)}
                />
              </div>
            )}
            {active === "summary" && (
              <div className="form-grid">
                <Field
                  wide
                  label="Professional summary"
                  type="textarea"
                  value={data.summary}
                  onChange={(v) => setData((d) => ({ ...d, summary: v }))}
                  placeholder="A concise overview of your experience and strengths…"
                />
                <small className="char-count">
                  {data.summary.length} characters · Aim for 300–500
                </small>
              </div>
            )}
            {active === "experience" && (
              <Repeat
                title="Add experience"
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
                    title={x.role || `Experience ${i + 1}`}
                    onRemove={() => remove("experiences", x.id)}
                  >
                    <Field
                      label="Job title"
                      value={x.role}
                      onChange={(v) =>
                        updateList("experiences", x.id, "role", v)
                      }
                    />
                    <Field
                      label="Company"
                      value={x.company}
                      onChange={(v) =>
                        updateList("experiences", x.id, "company", v)
                      }
                    />
                    <Field
                      label="Location"
                      value={x.location}
                      onChange={(v) =>
                        updateList("experiences", x.id, "location", v)
                      }
                    />
                    <Field
                      label="Start date"
                      type="month"
                      value={x.start}
                      onChange={(v) =>
                        updateList("experiences", x.id, "start", v)
                      }
                    />
                    <Field
                      label="End date"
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
                      I currently work here
                    </label>
                    <Field
                      wide
                      label="Achievements & responsibilities"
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
                title="Add education"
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
                    title={x.degree || `Education ${i + 1}`}
                    onRemove={() => remove("education", x.id)}
                  >
                    <Field
                      label="Degree"
                      value={x.degree}
                      onChange={(v) =>
                        updateList("education", x.id, "degree", v)
                      }
                    />
                    <Field
                      label="Institution"
                      value={x.institution}
                      onChange={(v) =>
                        updateList("education", x.id, "institution", v)
                      }
                    />
                    <Field
                      label="Location"
                      value={x.location}
                      onChange={(v) =>
                        updateList("education", x.id, "location", v)
                      }
                    />
                    <Field
                      label="Start date"
                      type="month"
                      value={x.start}
                      onChange={(v) =>
                        updateList("education", x.id, "start", v)
                      }
                    />
                    <Field
                      label="End date"
                      type="month"
                      value={x.end}
                      onChange={(v) => updateList("education", x.id, "end", v)}
                    />
                    <Field
                      wide
                      label="Description"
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
                title="Add project"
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
                    title={x.name || `Project ${i + 1}`}
                    onRemove={() => remove("projects", x.id)}
                  >
                    <Field
                      label="Project name"
                      value={x.name}
                      onChange={(v) => updateList("projects", x.id, "name", v)}
                    />
                    <Field
                      label="Technologies"
                      value={x.technologies}
                      onChange={(v) =>
                        updateList("projects", x.id, "technologies", v)
                      }
                    />
                    <Field
                      label="Project URL"
                      type="url"
                      value={x.url}
                      onChange={(v) => updateList("projects", x.id, "url", v)}
                    />
                    <Field
                      label="GitHub URL"
                      type="url"
                      value={x.github}
                      onChange={(v) =>
                        updateList("projects", x.id, "github", v)
                      }
                    />
                    <Field
                      wide
                      label="Description"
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
                title="Add certification"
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
                    title={x.name || `Certification ${i + 1}`}
                    onRemove={() => remove("certifications", x.id)}
                  >
                    <Field
                      label="Certification name"
                      value={x.name}
                      onChange={(v) =>
                        updateList("certifications", x.id, "name", v)
                      }
                    />
                    <Field
                      label="Organization"
                      value={x.organization}
                      onChange={(v) =>
                        updateList("certifications", x.id, "organization", v)
                      }
                    />
                    <Field
                      label="Date"
                      type="month"
                      value={x.date}
                      onChange={(v) =>
                        updateList("certifications", x.id, "date", v)
                      }
                    />
                    <Field
                      label="Credential URL"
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
              Save & continue <span>→</span>
            </button>
          </div>
        </section>
        <section className="preview-pane">
          <div className="preview-toolbar">
            <b>Live preview</b>
            <div>
              {(
                [
                  "ats",
                  "modern",
                  "classic",
                  "executive",
                  "minimal",
                  "creative",
                  "swiss",
                  "compact",
                  "elegant",
                  "meridian",
                  "ledger",
                  "bloom",
                  "onyx",
                  "pulse",
                  "horizon",
                  "aurora",
                  "saffron",
                  "hunter",
                  "slate",
                  "editorial",
                  "cobalt",
                ] as const
              ).map((t) => (
                <button
                  className={data.template === t ? "active" : ""}
                  key={t}
                  title={`${t} template`}
                  onClick={() => setData((d) => ({ ...d, template: t }))}
                >
                  {t}
                </button>
              ))}
            </div>
            <LayoutTemplate size={16} />
          </div>
          <div className="page-wrap">
            <CVPreview data={data} />
          </div>
        </section>
      </main>
      <AIChat cv={data} />
    </div>
  );
}
const sectionHelp: Record<string, string> = {
  personal:
    "Let’s start with the essentials. This appears at the top of your CV.",
  summary:
    "Write a compelling snapshot of your expertise, impact, and career direction.",
  experience:
    "Show where you’ve made an impact. Lead with outcomes, not just duties.",
  education: "Add your academic background and relevant achievements.",
  skills:
    "Highlight the tools, methods, and strengths most relevant to your target role.",
  projects:
    "Showcase work that demonstrates your craft, curiosity, and results.",
  certifications: "Add credentials that strengthen your professional story.",
};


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
  return (
    <div className="entry-form">
      <div className="entry-title">
        <b>{title}</b>
        <span>
          <ChevronDown size={16} />
          <button onClick={onRemove} aria-label="Remove entry">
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
  return (
    <div>
      <div className="skill-input">
        <input
          value={value}
          placeholder="Type a skill and press Enter"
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
          Add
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
        Click a skill to remove it. Add 6–10 skills tailored to the role.
      </p>
    </div>
  );
}
