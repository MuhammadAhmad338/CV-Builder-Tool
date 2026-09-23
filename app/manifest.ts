import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CVBuilder Tool — Professional CV Builder", short_name: "CVBuilder Tool",
    description: "Build an ATS-friendly CV with professional templates and instant PDF downloads.",
    start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#4f46e5",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
