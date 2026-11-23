export const siteConfig = {
  name: "CVBuilder Tool",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.cvbuildertool.com"
  ).replace(/\/$/, ""),
  title: "CVBuilder Tool — Free Online CV Builder",
  description:
    "Create a professional, ATS-friendly CV with polished templates, real-time editing, and instant PDF downloads. Free and private—no sign-up required.",
};
