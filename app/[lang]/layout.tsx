import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { CVProvider } from "@/components/CVProvider";
import { I18nProvider } from "@/components/I18nProvider";
import { getDictionary } from "@/lib/dictionaries";
import { dir, hasLocale, htmlLang, languageAlternates, locales, ogLocale } from "@/lib/i18n";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Geist_Mono, Google_Sans_Flex } from "next/font/google";

// Google Sans Flex is the single UI typeface. It is a variable font: the extra
// axes let headings use optical sizing, width and rounded terminals.
const googleSansFlex = Google_Sans_Flex({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext", "vietnamese"],
  axes: ["opsz", "wdth", "ROND"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = await getDictionary(lang);
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: meta.title, template: `%s | ${siteConfig.name}` },
    description: meta.description,
    keywords: ["CV maker", "CV builder", "CV builder tool", "resume builder", "resume maker", "free CV maker", "free resume builder", "online CV builder", "ATS friendly CV", "CV templates", "resume templates"],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name, publisher: siteConfig.name, category: "Career tools",
    alternates: languageAlternates(lang, "/"),
    openGraph: { type: "website", locale: ogLocale[lang], url: "/", siteName: siteConfig.name, title: meta.title, description: meta.description },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { nav, templates, builder, chat } = await getDictionary(lang);
  return (
    <html
      lang={htmlLang[lang]}
      dir={dir(lang)}
      className={`${googleSansFlex.variable} ${geistMono.variable} h-full antialiased`}
    >
      <GoogleAnalytics gaId="G-LQB6FV4EFG" />
      <body className="min-h-full flex flex-col">
        <I18nProvider locale={lang} dict={{ nav, templates, builder, chat }}>
          <CVProvider>{children}</CVProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
