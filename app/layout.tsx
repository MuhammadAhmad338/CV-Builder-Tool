import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { CVProvider } from "@/components/CVProvider";
import { siteConfig } from "@/lib/site";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const instrument = Instrument_Serif({ variable: "--font-display", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: "%s | Resumely" },
  description: siteConfig.description,
  keywords: ["CV builder", "resume builder", "free CV maker", "ATS friendly CV", "professional CV templates", "CV PDF download", "online resume builder"],
  authors: [{ name: "Resumely", url: siteConfig.url }],
  creator: "Resumely", publisher: "Resumely", category: "Career tools",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", url: "/", siteName: "Resumely", title: siteConfig.title, description: siteConfig.description },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${geistMono.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><CVProvider>{children}</CVProvider></body>
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6961082973354940"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
    </html>
  );
}
