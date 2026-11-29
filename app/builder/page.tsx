import BuilderApp from "@/components/builder/BuilderApp";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Free CV Builder & Resume Maker", description: "Create and download a professional CV or resume for free with CVBuilder Tool's real-time CV maker. No sign-up required.", robots: { index: true, follow: true }, alternates: { canonical: "/builder" } };

export default function BuilderPage() { return <BuilderApp /> }
