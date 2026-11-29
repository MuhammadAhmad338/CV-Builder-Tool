import SiteHeader from "@/components/SiteHeader"; 
import TemplateGallery from "@/components/TemplateGallery";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, languageAlternates, localePath } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/templates">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).templatesPage;
  return { title: t.metaTitle, description: t.metaDescription, alternates: languageAlternates(lang, "/templates"), openGraph: { title: t.ogTitle, description: t.ogDescription, url: localePath(lang, "/templates") } };
}
export default async function TemplatesPage({ params }: PageProps<"/[lang]/templates">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (await getDictionary(lang)).templatesPage;
  return <main><SiteHeader /><section className="page-hero"><span className="kicker">{t.kicker}</span><h1>{t.title}</h1><p>{t.lead}</p></section><TemplateGallery /></main>
}
