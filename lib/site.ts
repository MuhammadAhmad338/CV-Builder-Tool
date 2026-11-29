export const siteConfig = {
  name: "CVBuilder Tool",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.cvbuildertool.com"
  ).replace(/\/$/, ""),
  title: "Free CV Maker & Resume Builder | CVBuilder Tool",
  description:
    "Free CV maker and resume builder. Create a professional, ATS-friendly CV or resume with 27 templates, live preview and instant PDF download. No sign-up.",
};
