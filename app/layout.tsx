import "./globals.css";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { CVProvider } from "@/components/CVProvider";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Geist_Mono, Instrument_Serif, Manrope } from "next/font/google";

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
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: ["CV maker", "CV builder", "CV builder tool", "resume builder", "resume maker", "free CV maker", "free resume builder", "online CV builder", "ATS friendly CV", "CV templates", "resume templates"],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name, publisher: siteConfig.name, category: "Career tools",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", url: "/", siteName: siteConfig.name, title: siteConfig.title, description: siteConfig.description },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${geistMono.variable} ${instrument.variable} h-full antialiased`}
    >
      <GoogleAnalytics gaId="G-LQB6FV4EFG" />
      <body className="min-h-full flex flex-col"><CVProvider>{children}</CVProvider></body>
    </html>
  );
}
