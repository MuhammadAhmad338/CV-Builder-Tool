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
export const sectionTitles = (template: TemplateId) =>
  strictAtsTemplates.has(template)
    ? { summary: "Professional Summary", experience: "Work Experience", education: "Education", skills: "Skills", projects: "Projects", certifications: "Certifications" }
    : { summary: "Profile", experience: "Experience", education: "Education", skills: "Skills", projects: "Selected projects", certifications: "Certifications" };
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
