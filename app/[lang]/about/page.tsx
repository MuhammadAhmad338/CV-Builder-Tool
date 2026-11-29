import SiteHeader from "@/components/SiteHeader"; import Link from "next/link"; import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, languageAlternates, localePath } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    const t = (await getDictionary(lang)).about;
    return { title: t.metaTitle, description: t.metaDescription, alternates: languageAlternates(lang, "/about"), openGraph: { title: t.ogTitle, description: t.ogDescription, url: localePath(lang, "/about") } };
}
export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const t = (await getDictionary(lang)).about;
    return <main>
        <SiteHeader />
        <section className="page-hero"><span className="kicker">{t.kicker}</span><h1>{t.title}</h1><p>{t.lead}</p></section><article className="about-content"><p>{t.p1}</p><h2>{t.h2a}</h2><p>{t.p2}</p><div className="about-values">{t.values.map(v => <div key={v.title}><b>{v.title}</b><p>{v.text}</p></div>)}</div><h2>{t.h2b}</h2><Link href={localePath(lang, "/builder")} className="button">{t.cta} <ArrowRight size={16} /></Link></article>
    </main>
}
