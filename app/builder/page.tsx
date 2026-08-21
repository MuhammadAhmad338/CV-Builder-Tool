import BuilderApp from "@/components/builder/BuilderApp";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "CV Builder", description: "Create and download your professional CV with Resumely's real-time editor.", robots: { index: false, follow: false }, alternates: { canonical: "/builder" } };
export default function BuilderPage(){return <BuilderApp/>}
