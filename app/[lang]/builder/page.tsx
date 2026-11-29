import BuilderApp from "@/components/builder/BuilderApp";
import type { Metadata } from "next";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, languageAlternates } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/builder">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).builderPage;
  return { title: t.metaTitle, description: t.metaDescription, robots: { index: true, follow: true }, alternates: languageAlternates(lang, "/builder") };
}

export default function BuilderPage() { return <BuilderApp /> }
