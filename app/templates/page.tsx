import SiteHeader from "@/components/SiteHeader"; 
import TemplateGallery from "@/components/TemplateGallery";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "27 Free CV & Resume Templates", description: "Explore 27 free, professional CV and resume templates across ATS-friendly, modern, executive, minimal, creative, and classic styles. Download as PDF.", alternates: { canonical: "/templates" }, openGraph: { title: "27 Free CV & Resume Templates | CVBuilder Tool", description: "Choose a polished, ATS-friendly CV template and customize it in minutes.", url: "/templates" } };
export default function TemplatesPage() { return <main><SiteHeader /><section className="page-hero"><span className="kicker">PROFESSIONAL TEMPLATES</span><h1>A style for every story.</h1><p>Every CVBuilder Tool template is designed for clarity, easy scanning, and a professional first impression. Switch anytime without losing your work.</p></section><TemplateGallery /></main> }
