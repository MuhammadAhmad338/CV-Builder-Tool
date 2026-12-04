"use client";
import {
  Document,
  Font,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import {
  CVData,
  CvLang,
  TemplateId,
  cvLabels,
  formatMonth,
  sectionTitles,
  strictAtsTemplates,
} from "@/lib/cv-types";

Font.registerHyphenationCallback((word) => [word]);

const palette: Record<
  TemplateId,
  { accent: string; pale: string; ink: string }
> = {
  ats: { accent: "#111827", pale: "#f3f4f6", ink: "#111827" },
  modern: { accent: "#4f46e5", pale: "#eef2ff", ink: "#1d2939" },
  classic: { accent: "#27272a", pale: "#f4f4f5", ink: "#27272a" },
  executive: { accent: "#17324d", pale: "#e9eff3", ink: "#172b3d" },
  minimal: { accent: "#525252", pale: "#f5f5f5", ink: "#262626" },
  creative: { accent: "#e25e3f", pale: "#fff0eb", ink: "#243247" },
  swiss: { accent: "#d92d20", pale: "#202020", ink: "#202020" },
  compact: { accent: "#344054", pale: "#f2f4f7", ink: "#273142" },
  elegant: { accent: "#713b69", pale: "#f7eff5", ink: "#41243d" },
  meridian: { accent: "#167d78", pale: "#e5f5f3", ink: "#134e4a" },
  ledger: { accent: "#183153", pale: "#edf1f6", ink: "#183153" },
  bloom: { accent: "#9a6b78", pale: "#f5e9ec", ink: "#445f4a" },
  onyx: { accent: "#111111", pale: "#111111", ink: "#111111" },
  pulse: { accent: "#7c3aed", pale: "#f3e8ff", ink: "#312e81" },
  horizon: { accent: "#2563a8", pale: "#e7f2fa", ink: "#163c67" },
  aurora: { accent: "#7168ba", pale: "#f1effc", ink: "#413b79" },
  saffron: { accent: "#b47509", pale: "#fff5dc", ink: "#523b13" },
  hunter: { accent: "#36785a", pale: "#e8f3ed", ink: "#1e4936" },
  slate: { accent: "#475467", pale: "#f2f4f7", ink: "#344054" },
  editorial: { accent: "#564936", pale: "#f3efe8", ink: "#342d24" },
  cobalt: { accent: "#175cd3", pale: "#eff4ff", ink: "#1849a9" },
  clarity: { accent: "#111827", pale: "#ffffff", ink: "#111827" },
  scholar: { accent: "#111827", pale: "#ffffff", ink: "#111827" },
  precision: { accent: "#1f3a5f", pale: "#ffffff", ink: "#1f3a5f" },
  keystone: { accent: "#1f2937", pale: "#ffffff", ink: "#1f2937" },
  metro: { accent: "#0f766e", pale: "#ffffff", ink: "#134e4a" },
  sterling: { accent: "#7a2733", pale: "#ffffff", ink: "#3f1d24" },
};

// Strict ATS templates: single column, standard fonts, no fills, text-only accents.
const atsVariants = {
  clarity: StyleSheet.create({
    page: {
      paddingTop: 42,
      paddingRight: 46,
      paddingLeft: 46,
      color: "#1f2937",
    },
    head: {},
    name: {},
    role: { fontFamily: "Helvetica-Bold", color: "#111827" },
    contact: { color: "#374151" },
    title: {
      fontSize: 8.5,
      letterSpacing: 0.6,
      borderBottomWidth: 1.2,
      paddingBottom: 2,
      marginBottom: 6,
    },
  }),
  scholar: StyleSheet.create({
    page: {
      fontFamily: "Times-Roman",
      paddingTop: 46,
      paddingRight: 50,
      paddingLeft: 50,
      color: "#1f2937",
    },
    head: { textAlign: "center" },
    name: {
      fontFamily: "Times-Bold",
      fontSize: 25,
      letterSpacing: 0,
      textAlign: "center",
    },
    role: { fontFamily: "Times-Italic", color: "#374151", textAlign: "center" },
    contact: { textAlign: "center", color: "#374151" },
    title: {
      fontFamily: "Times-Bold",
      fontSize: 9,
      letterSpacing: 1.4,
      borderBottomWidth: 0.8,
    },
  }),
  precision: StyleSheet.create({
    page: { color: "#1f2937" },
    head: {
      borderBottomWidth: 1.5,
      borderBottomColor: "#1f3a5f",
      paddingBottom: 11,
    },
    name: {},
    role: {},
    contact: {},
    title: {
      borderBottomWidth: 0,
      paddingBottom: 0,
      marginBottom: 5,
      letterSpacing: 1,
    },
  }),
  keystone: StyleSheet.create({
    page: { color: "#1f2937" },
    head: {},
    name: { textTransform: "uppercase", letterSpacing: 0.4 },
    role: { color: "#4b5563" },
    contact: {},
    title: {
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderTopColor: "#4b5563",
      borderBottomColor: "#4b5563",
      paddingTop: 3,
      paddingBottom: 3,
      letterSpacing: 1.3,
    },
  }),
  metro: StyleSheet.create({
    page: {
      paddingTop: 32,
      paddingRight: 38,
      paddingBottom: 38,
      paddingLeft: 38,
      color: "#1f2937",
    },
    head: { marginBottom: 11 },
    name: { fontSize: 21 },
    role: {},
    contact: {},
    title: {
      fontSize: 7.5,
      paddingBottom: 2,
      marginBottom: 5,
      borderBottomColor: "#99c8c2",
    },
  }),
  sterling: StyleSheet.create({
    page: { color: "#1f2937" },
    head: {
      borderBottomWidth: 1,
      borderBottomColor: "#7a2733",
      paddingBottom: 11,
    },
    name: { fontFamily: "Times-Roman", fontSize: 26, letterSpacing: 0 },
    role: {},
    contact: {},
    title: {
      fontFamily: "Times-Bold",
      fontSize: 10,
      textTransform: "none",
      letterSpacing: 0.2,
      borderBottomColor: "#d8c3c6",
      borderBottomWidth: 0.8,
    },
  }),
};

const s = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingRight: 42,
    paddingBottom: 46,
    paddingLeft: 42,
    fontFamily: "Helvetica",
    fontSize: 9,
    color: "#1d2939",
    lineHeight: 1.45,
    backgroundColor: "#ffffff",
  },
  pageModern: { borderTopWidth: 7, borderTopColor: "#4f46e5" },
  pageClassic: {
    fontFamily: "Times-Roman",
    paddingTop: 48,
    paddingRight: 48,
    paddingLeft: 48,
  },
  pageExecutive: {
    borderLeftWidth: 11,
    borderLeftColor: "#17324d",
    paddingLeft: 39,
  },
  pageMinimal: { paddingTop: 52, paddingRight: 50, paddingLeft: 50 },
  pageCreative: {
    borderTopWidth: 11,
    borderTopColor: "#e25e3f",
    paddingLeft: 50,
  },
  pageSwiss: { borderTopWidth: 14, borderTopColor: "#d92d20", paddingTop: 38 },
  pageCompact: {
    paddingTop: 32,
    paddingRight: 38,
    paddingBottom: 38,
    paddingLeft: 38,
    fontSize: 8,
    lineHeight: 1.35,
  },
  pageElegant: {
    fontFamily: "Times-Roman",
    borderTopWidth: 8,
    borderTopColor: "#713b69",
    paddingTop: 46,
    paddingRight: 48,
    paddingLeft: 48,
  },
  pageMeridian: {
    borderLeftWidth: 9,
    borderLeftColor: "#167d78",
    paddingLeft: 43,
  },
  pageLedger: { borderTopWidth: 18, borderTopColor: "#183153", paddingTop: 34 },
  pageBloom: { borderTopWidth: 8, borderTopColor: "#9a6b78", paddingLeft: 48 },
  pageOnyx: { borderTopWidth: 15, borderTopColor: "#111111", paddingTop: 34 },
  pagePulse: {
    borderTopWidth: 10,
    borderTopColor: "#7c3aed",
    borderBottomWidth: 10,
    borderBottomColor: "#f59e0b",
  },
  pageHorizon: {
    borderTopWidth: 25,
    borderTopColor: "#2563a8",
    paddingTop: 32,
  },
  pageAurora: { borderTopWidth: 10, borderTopColor: "#7c73c9" },
  pageSaffron: {
    borderTopWidth: 12,
    borderTopColor: "#d99316",
    paddingTop: 35,
  },
  pageHunter: {
    borderLeftWidth: 10,
    borderLeftColor: "#285943",
    paddingLeft: 41,
  },
  pageSlate: { borderTopWidth: 7, borderTopColor: "#667085" },
  pageEditorial: {
    fontFamily: "Times-Roman",
    borderWidth: 1,
    borderColor: "#c8bda9",
    margin: 10,
    paddingTop: 38,
    paddingRight: 38,
    paddingBottom: 40,
    paddingLeft: 38,
  },
  pageCobalt: { borderTopWidth: 8, borderTopColor: "#175cd3" },
  head: { marginBottom: 17 },
  headCentered: { textAlign: "center", marginBottom: 22 },
  headExecutive: { backgroundColor: "#f2f5f7", padding: 14, marginBottom: 14 },
  headCompact: {
    borderBottomWidth: 1.5,
    borderBottomColor: "#344054",
    paddingBottom: 9,
    marginBottom: 11,
  },
  headLedger: {
    borderBottomWidth: 2,
    borderBottomColor: "#183153",
    paddingBottom: 11,
  },
  headOnyx: {
    borderBottomWidth: 3,
    borderBottomColor: "#111111",
    paddingBottom: 11,
  },
  headHorizon: { backgroundColor: "#edf5fb", padding: 13, marginBottom: 14 },
  headSaffron: {
    borderBottomWidth: 1.5,
    borderBottomColor: "#d99316",
    paddingBottom: 10,
  },
  headEditorial: {
    borderBottomWidth: 1,
    borderBottomColor: "#8c7a60",
    paddingBottom: 12,
  },
  name: {
    fontSize: 24,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.45,
    lineHeight: 1.1,
  },
  nameClassic: { fontFamily: "Times-Bold", textAlign: "center" },
  nameMinimal: { fontFamily: "Helvetica", fontSize: 22, letterSpacing: 0.6 },
  nameCreative: { fontSize: 27 },
  nameSwiss: { fontSize: 28, letterSpacing: -1 },
  nameCompact: { fontSize: 21 },
  nameElegant: {
    fontFamily: "Times-Roman",
    fontSize: 26,
    fontWeight: 400,
    textAlign: "center",
  },
  nameOnyx: { fontSize: 27, textTransform: "uppercase", letterSpacing: -0.8 },
  namePulse: { fontSize: 27 },
  nameEditorial: { fontFamily: "Times-Roman", fontSize: 27, fontWeight: 400 },
  role: { fontSize: 10.5, marginTop: 4 },
  roleUpper: {
    fontSize: 8,
    textTransform: "uppercase",
    letterSpacing: 1.4,
    marginTop: 6,
  },
  roleItalic: { fontFamily: "Times-Italic", fontSize: 10.5, marginTop: 4 },
  centerText: { textAlign: "center" },
  contact: { fontSize: 7.5, color: "#667085", marginTop: 7, lineHeight: 1.4 },
  contactCentered: { textAlign: "center" },
  section: { marginTop: 12 },
  sectionCompact: { marginTop: 8 },
  sectionTitle: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 1.15,
    borderBottomWidth: 0.65,
    paddingBottom: 3,
    marginBottom: 7,
  },
  sectionTitleClassic: {
    fontFamily: "Times-Bold",
    textAlign: "center",
    borderTopWidth: 0.6,
    paddingTop: 3,
    letterSpacing: 1.7,
  },
  sectionTitleMinimal: {
    borderBottomWidth: 0,
    paddingBottom: 0,
    letterSpacing: 1.8,
  },
  sectionTitleSwiss: {
    borderBottomWidth: 0,
    borderLeftWidth: 4,
    paddingLeft: 7,
    paddingTop: 1,
    paddingBottom: 1,
  },
  sectionTitleEditorial: {
    fontFamily: "Times-Bold",
    fontSize: 10,
    textTransform: "none",
    letterSpacing: 0.2,
    borderBottomWidth: 0,
  },
  sectionTitleCobalt: {
    borderBottomWidth: 0,
    borderLeftWidth: 4,
    paddingLeft: 7,
    paddingTop: 1,
    paddingBottom: 1,
  },
  sectionTitleCompact: { fontSize: 7.5, paddingBottom: 2, marginBottom: 5 },
  sectionTitleElegant: {
    fontFamily: "Times-Bold",
    textAlign: "center",
    borderBottomWidth: 0,
    letterSpacing: 1.8,
  },
  entry: { marginBottom: 8 },
  entryCompact: { marginBottom: 5 },
  row: { flexDirection: "row", alignItems: "flex-start" },
  mainCol: { flexGrow: 1, flexBasis: 0, paddingRight: 8 },
  dateCol: {
    width: 92,
    textAlign: "right",
    fontSize: 7.5,
    color: "#667085",
    paddingTop: 1,
  },
  itemTitle: { fontSize: 9.7, fontFamily: "Helvetica-Bold", lineHeight: 1.25 },
  classicItemTitle: { fontFamily: "Times-Bold" },
  company: {
    fontSize: 8.3,
    fontFamily: "Helvetica-Bold",
    color: "#475467",
    marginTop: 1,
    marginBottom: 2,
  },
  classicCompany: { fontFamily: "Times-Bold" },
  body: { fontSize: 8.4, color: "#344054", lineHeight: 1.45 },
  bodyCompact: { fontSize: 7.6, lineHeight: 1.35 },
  projectMeta: { fontSize: 7.2, color: "#667085", marginTop: 2 },
  skills: { flexDirection: "row", flexWrap: "wrap", gap: 5 },
  skill: {
    fontSize: 7.8,
    paddingTop: 3,
    paddingRight: 6,
    paddingBottom: 3,
    paddingLeft: 6,
    borderRadius: 3,
  },
  skillPlain: { padding: 0, marginRight: 7 },
  skillSquare: { borderRadius: 0 },
  footer: {
    position: "absolute",
    left: 42,
    right: 42,
    bottom: 20,
    fontSize: 6.5,
    color: "#98a2b3",
    textAlign: "right",
  },
});

const safe = (v: string) => {
  const clean = v
    .replace(/^https?:\/\//, " ")
    .trim()
    .replace(/\/$/, "");
  return clean.length > 36 ? `${clean.slice(0, 33)}...` : clean;
};

export default function CVPdf({
  data,
  lang = "en",
}: {
  data: CVData;
  lang?: CvLang;
}) {
  const fmt = (v: string) => formatMonth(v, lang);
  const l = cvLabels(lang);
  const t = data.template;
  const colors = palette[t];
  const classic = t === "classic";
  const executive = t === "executive";
  const minimal = t === "minimal";
  const creative = t === "creative";
  const swiss = t === "swiss";
  const compact = t === "compact";
  const elegant = t === "elegant";
  const meridian = t === "meridian";
  const ledger = t === "ledger";
  const bloom = t === "bloom";
  const onyx = t === "onyx";
  const pulse = t === "pulse";
  const horizon = t === "horizon";
  const aurora = t === "aurora";
  const saffron = t === "saffron";
  const hunter = t === "hunter";
  const slate = t === "slate";
  const editorial = t === "editorial";
  const cobalt = t === "cobalt";
  const centered = classic || elegant;
  const strictAts = strictAtsTemplates.has(t);
  const v = strictAts ? atsVariants[t as keyof typeof atsVariants] : undefined;
  const dense = compact || t === "metro";
  const titles = sectionTitles(t, lang);
  const pageStyle = [
    s.page,
    t === "modern" ? s.pageModern : {},
    classic ? s.pageClassic : {},
    executive ? s.pageExecutive : {},
    minimal ? s.pageMinimal : {},
    creative ? s.pageCreative : {},
    swiss ? s.pageSwiss : {},
    compact ? s.pageCompact : {},
    elegant ? s.pageElegant : {},
    meridian ? s.pageMeridian : {},
    ledger ? s.pageLedger : {},
    bloom ? s.pageBloom : {},
    onyx ? s.pageOnyx : {},
    pulse ? s.pagePulse : {},
    horizon ? s.pageHorizon : {},
    aurora ? s.pageAurora : {},
    saffron ? s.pageSaffron : {},
    hunter ? s.pageHunter : {},
    slate ? s.pageSlate : {},
    editorial ? s.pageEditorial : {},
    cobalt ? s.pageCobalt : {},
    v?.page ?? {},
  ];
  const headStyle = [
    s.head,
    centered ? s.headCentered : {},
    executive ? s.headExecutive : {},
    compact ? s.headCompact : {},
    ledger ? s.headLedger : {},
    onyx ? s.headOnyx : {},
    horizon ? s.headHorizon : {},
    saffron ? s.headSaffron : {},
    editorial ? s.headEditorial : {},
    v?.head ?? {},
  ];
  const nameStyle = [
    s.name,
    classic ? s.nameClassic : {},
    minimal ? s.nameMinimal : {},
    creative ? s.nameCreative : {},
    swiss ? s.nameSwiss : {},
    compact ? s.nameCompact : {},
    elegant ? s.nameElegant : {},
    onyx ? s.nameOnyx : {},
    pulse ? s.namePulse : {},
    editorial ? s.nameEditorial : {},
    { color: colors.ink },
    v?.name ?? {},
  ];
  const roleStyle = [
    s.role,
    minimal || swiss || onyx ? s.roleUpper : {},
    elegant ? s.roleItalic : {},
    { color: colors.accent },
    centered ? s.centerText : {},
    v?.role ?? {},
  ];
  const sectionTitleStyle = [
    s.sectionTitle,
    classic ? s.sectionTitleClassic : {},
    minimal ? s.sectionTitleMinimal : {},
    swiss ? s.sectionTitleSwiss : {},
    compact ? s.sectionTitleCompact : {},
    elegant ? s.sectionTitleElegant : {},
    editorial ? s.sectionTitleEditorial : {},
    cobalt ? s.sectionTitleCobalt : {},
    {
      color: colors.accent,
      borderBottomColor: colors.accent,
      borderLeftColor: colors.accent,
    },
    v?.title ?? {},
  ];
  const bodyStyle = [s.body, dense ? s.bodyCompact : {}];
  const itemTitleStyle = [
    s.itemTitle,
    classic || elegant || editorial ? s.classicItemTitle : {},
  ];
  const companyStyle = [
    s.company,
    classic || elegant || editorial ? s.classicCompany : {},
  ];
  const skillStyle = [
    s.skill,
    {
      backgroundColor: colors.pale,
      color: swiss || onyx ? "#ffffff" : colors.accent,
    },
    t === "ats" ? s.skillPlain : {},
    swiss || ledger || onyx || saffron || editorial ? s.skillSquare : {},
  ];
  const p = data.personal;
  const contact = [
    p.email,
    p.phone,
    p.location,
    p.linkedin,
    p.github,
    p.website,
  ]
    .filter(Boolean)
    .map(safe)
    .join("  |  ");
  const section = (title: string, children: React.ReactNode) => (
    <View
      style={[s.section, dense ? s.sectionCompact : {}]}
      minPresenceAhead={54}
    >
      <Text style={sectionTitleStyle}>{title}</Text>
      {children}
    </View>
  );
  const entry = (
    key: string,
    title: string,
    dates?: string,
    subtitle?: string,
    description?: string,
    meta?: string,
  ) => (
    <View key={key} style={[s.entry, dense ? s.entryCompact : {}]} wrap={false}>
      <View style={s.row}>
        <View style={s.mainCol}>
          <Text style={itemTitleStyle}>{title}</Text>
        </View>
        {dates && <Text style={s.dateCol}>{dates}</Text>}
      </View>
      {subtitle && <Text style={companyStyle}>{subtitle}</Text>}
      {description && <Text style={bodyStyle}>{description}</Text>}
      {meta && <Text style={s.projectMeta}>{safe(meta)}</Text>}
    </View>
  );
  return (
    <Document
      title={`${p.fullName || "Professional"} CV`}
      author={p.fullName || "CVBuilder Tool"}
      subject={l.subject}
      language={lang}
    >
      <Page size="A4" style={pageStyle} wrap>
        <View style={headStyle}>
          <Text style={nameStyle}>{p.fullName || l.yourName}</Text>
          <Text style={roleStyle}>{p.title || l.professionalTitle}</Text>
          <Text
            style={[
              s.contact,
              centered ? s.contactCentered : {},
              v?.contact ?? {},
            ]}
          >
            {contact}
          </Text>
        </View>
        {data.summary &&
          section(
            titles.summary,
            <Text style={bodyStyle}>{data.summary}</Text>,
          )}
        {!!data.experiences.length &&
          section(
            titles.experience,
            data.experiences.map((x) =>
              entry(
                x.id,
                x.role || l.role,
                `${fmt(x.start)}${x.start ? " - " : ""}${x.current ? l.present : fmt(x.end)}`,
                `${x.company}${x.location ? ` | ${x.location}` : ""}`,
                x.description,
              ),
            ),
          )}
        {!!data.education.length &&
          section(
            titles.education,
            data.education.map((x) =>
              entry(
                x.id,
                x.degree || l.degree,
                `${fmt(x.start)}${x.start ? " - " : ""}${fmt(x.end)}`,
                `${x.institution}${x.location ? ` | ${x.location}` : ""}`,
                x.description,
              ),
            ),
          )}
        {!!data.skills.length &&
          section(
            titles.skills,
            strictAts ? (
              <Text style={bodyStyle}>{data.skills.join("  •  ")}</Text>
            ) : (
              <View style={s.skills}>
                {data.skills.map((x) => (
                  <Text key={x} style={skillStyle}>
                    {x}
                  </Text>
                ))}
              </View>
            ),
          )}
        {!!data.projects.length &&
          section(
            titles.projects,
            data.projects.map((x) =>
              entry(
                x.id,
                x.name || l.project,
                x.url ? safe(x.url) : undefined,
                undefined,
                x.description,
                [x.technologies, x.github].filter(Boolean).join(" | "),
              ),
            ),
          )}
        {!!data.certifications.length &&
          section(
            titles.certifications,
            data.certifications.map((x) =>
              entry(
                x.id,
                x.name || l.certification,
                fmt(x.date),
                x.organization,
                undefined,
                x.url,
              ),
            ),
          )}
        <Text
          fixed
          style={s.footer}
          render={({ pageNumber, totalPages }) =>
            `${p.fullName || "CV"}  |  ${pageNumber} / ${totalPages}`
          }
        />
      </Page>
    </Document>
  );
}
