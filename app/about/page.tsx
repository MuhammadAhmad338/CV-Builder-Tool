import SiteHeader from "@/components/SiteHeader"; import Link from "next/link"; import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About", description: "Learn how CVBuilder Tool makes professional CV creation simple, private, and accessible with no account required.", alternates: { canonical: "/about" }, openGraph: { title: "About CVBuilder Tool", description: "A simple, private way to create a professional CV.", url: "/about" } };
export default function AboutPage(){
    return <main>
        <SiteHeader/>
        <section className="page-hero"><span className="kicker">ABOUT CVBUILDER TOOL</span><h1>Good work deserves a great introduction.</h1><p>We built CVBuilder Tool to make professional CV design accessible, calm, and genuinely useful for everyone.</p></section><article className="about-content"><p>Writing a CV is hard enough. Formatting one should not be. CVBuilder Tool gives you thoughtful prompts, refined templates, and an honest preview of your final document so you can focus on the substance of your story.</p><h2>Simple on purpose.</h2><p>No accounts, subscriptions, or hidden steps. Your information is saved directly in your browser and stays under your control. When you are ready, your CV exports as a crisp PDF you can use anywhere.</p><div className="about-values"><div><b>Clarity first</b><p>Every decision supports readable, confident communication.</p></div><div><b>Private always</b><p>Your career data stays on your device, where it belongs.</p></div><div><b>Built for momentum</b><p>From first edit to finished PDF in one focused workflow.</p></div></div><h2>Ready to tell your story?</h2><Link href="/builder" className="button">Create your CV <ArrowRight size={16}/></Link></article>
        </main>
}
