export const templateIds = [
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
  "clarity",
  "scholar",
  "precision",
  "keystone",
  "metro",
  "sterling",
] as const;
export type TemplateId = (typeof templateIds)[number];
/** Strict ATS templates: plain-text skills and standard section headings recruiters' parsers expect. */
export const strictAtsTemplates: ReadonlySet<TemplateId> = new Set<TemplateId>([
  "clarity",
  "scholar",
  "precision",
  "keystone",
  "metro",
  "sterling",
]);
/** Languages the CV document itself can be written in (the PDF's built-in fonts are Latin-only). */
export type CvLang = "en" | "es" | "fr" | "de";

type SectionTitles = { summary: string; experience: string; education: string; skills: string; projects: string; certifications: string };

const cvText: Record<CvLang, {
  ats: SectionTitles; regular: SectionTitles; present: string; yourName: string; professionalTitle: string;
  role: string; degree: string; project: string; certification: string; subject: string;
}> = {
  en: {
    ats: { summary: "Professional Summary", experience: "Work Experience", education: "Education", skills: "Skills", projects: "Projects", certifications: "Certifications" },
    regular: { summary: "Profile", experience: "Experience", education: "Education", skills: "Skills", projects: "Selected projects", certifications: "Certifications" },
    present: "Present", yourName: "Your name", professionalTitle: "Professional title",
    role: "Role", degree: "Degree", project: "Project", certification: "Certification", subject: "Curriculum Vitae",
  },
  es: {
    ats: { summary: "Perfil profesional", experience: "Experiencia laboral", education: "Formación", skills: "Habilidades", projects: "Proyectos", certifications: "Certificaciones" },
    regular: { summary: "Perfil", experience: "Experiencia", education: "Formación", skills: "Habilidades", projects: "Proyectos destacados", certifications: "Certificaciones" },
    present: "Actualidad", yourName: "Tu nombre", professionalTitle: "Título profesional",
    role: "Puesto", degree: "Título", project: "Proyecto", certification: "Certificación", subject: "Currículum vitae",
  },
  fr: {
    ats: { summary: "Profil professionnel", experience: "Expérience professionnelle", education: "Formation", skills: "Compétences", projects: "Projets", certifications: "Certifications" },
    regular: { summary: "Profil", experience: "Expérience", education: "Formation", skills: "Compétences", projects: "Projets choisis", certifications: "Certifications" },
    present: "Aujourd’hui", yourName: "Votre nom", professionalTitle: "Titre professionnel",
    role: "Poste", degree: "Diplôme", project: "Projet", certification: "Certification", subject: "Curriculum vitae",
  },
  de: {
    ats: { summary: "Berufsprofil", experience: "Berufserfahrung", education: "Ausbildung", skills: "Kenntnisse", projects: "Projekte", certifications: "Zertifikate" },
    regular: { summary: "Profil", experience: "Berufserfahrung", education: "Ausbildung", skills: "Kenntnisse", projects: "Ausgewählte Projekte", certifications: "Zertifikate" },
    present: "heute", yourName: "Ihr Name", professionalTitle: "Berufsbezeichnung",
    role: "Position", degree: "Abschluss", project: "Projekt", certification: "Zertifikat", subject: "Lebenslauf",
  },
};

export const sectionTitles = (template: TemplateId, lang: CvLang = "en") =>
  strictAtsTemplates.has(template) ? cvText[lang].ats : cvText[lang].regular;

export const cvLabels = (lang: CvLang = "en") => cvText[lang];

/** Formats a "YYYY-MM" value as e.g. "Mar 2022" / "März 2022". */
export const formatMonth = (value: string, lang: CvLang = "en") => {
  if (!value) return "";
  const [y, m] = value.split("-");
  return new Date(Number(y), Number(m) - 1).toLocaleString(lang, { month: "short", year: "numeric" });
};
export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
}
export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  description: string;
}
export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  start: string;
  end: string;
  description: string;
}
export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string;
  url: string;
  github: string;
}
export interface Certification {
  id: string;
  name: string;
  organization: string;
  date: string;
  url: string;
}
export interface CVData {
  personal: PersonalInfo;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  certifications: Certification[];
  template: TemplateId;
}
const uid = () => Math.random().toString(36).slice(2, 9);
export const emptyExperience = (): Experience => ({
  id: uid(),
  role: "",
  company: "",
  location: "",
  start: "",
  end: "",
  current: false,
  description: "",
});
export const emptyEducation = (): Education => ({
  id: uid(),
  degree: "",
  institution: "",
  location: "",
  start: "",
  end: "",
  description: "",
});
export const emptyProject = (): Project => ({
  id: uid(),
  name: "",
  description: "",
  technologies: "",
  url: "",
  github: "",
});
export const emptyCertification = (): Certification => ({
  id: uid(),
  name: "",
  organization: "",
  date: "",
  url: "",
});
export const initialCV: CVData = {
  personal: {
    fullName: "Alex Morgan",
    title: "Senior Product Designer",
    email: "alex.morgan@example.com",
    phone: "+1 415 555 0142",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexmorgan",
    github: "github.com/alexmorgan",
    website: "alexmorgan.design",
  },
  summary:
    "Product designer with 7+ years of experience turning complex problems into simple, intuitive digital experiences. Skilled in product strategy, user research, and building design systems that scale.",
  experiences: [
    {
      id: uid(),
      role: "Senior Product Designer",
      company: "Northstar Labs",
      location: "San Francisco, CA",
      start: "2022-03",
      end: "",
      current: true,
      description:
        "Led end-to-end design for the core analytics platform, improving activation by 28%. Built a cross-product design system used by five product teams.",
    },
    {
      id: uid(),
      role: "Product Designer",
      company: "Parcel & Co.",
      location: "Oakland, CA",
      start: "2019-06",
      end: "2022-02",
      current: false,
      description:
        "Partnered with research and engineering to ship customer-facing tools used by 120k+ small businesses.",
    },
  ],
  education: [
    {
      id: uid(),
      degree: "BFA, Interaction Design",
      institution: "California College of the Arts",
      location: "San Francisco, CA",
      start: "2015-09",
      end: "2019-05",
      description: "Graduated with distinction.",
    },
  ],
  skills: [
    "Product strategy",
    "Figma",
    "User research",
    "Prototyping",
    "Design systems",
    "Facilitation",
  ],
  projects: [
    {
      id: uid(),
      name: "Orbit Design System",
      description:
        "A modular, accessible component library and documentation hub.",
      technologies: "Figma, Storybook, React",
      url: "orbit.design",
      github: "",
    },
  ],
  certifications: [
    {
      id: uid(),
      name: "UX Management",
      organization: "Nielsen Norman Group",
      date: "2023-11",
      url: "",
    },
  ],
  template: "modern",
};
