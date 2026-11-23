import BuilderApp from "@/components/builder/BuilderApp";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "CV Builder", description: "Create and download your professional CV with CVBuilder Tool's real-time editor.", robots: { index: true, follow: true }, alternates: { canonical: "/builder" } };

export default function BuilderPage() { return <BuilderApp /> }
