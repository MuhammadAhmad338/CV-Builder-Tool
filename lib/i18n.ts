import type { Metadata } from "next";

export const locales = ["en", "zh", "hi", "es", "fr", "ar", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Native language names, shown in the language switcher. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文",
  hi: "हिन्दी",
  es: "Español",
  fr: "Français",
  ar: "العربية",
  de: "Deutsch",
};

export const htmlLang: Record<Locale, string> = {
  en: "en",
  zh: "zh-CN",
  hi: "hi",
  es: "es",
  fr: "fr",
  ar: "ar",
  de: "de",
};

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  zh: "zh_CN",
  hi: "hi_IN",
  es: "es_ES",
  fr: "fr_FR",
  ar: "ar_AR",
  de: "de_DE",
};

export const dir = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/** Pages that exist in every language. Guides are English-only. */
export const translatedPaths = ["/", "/builder", "/templates", "/resume-builder", "/about"] as const;

export const isEnglishOnlyPath = (path: string) =>
  path === "/guides" || path.startsWith("/guides/");

/** English keeps the unprefixed URLs; every other language lives under /{locale}. */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale || isEnglishOnlyPath(path.split(/[?#]/)[0])) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Splits a browser pathname such as "/de/builder" into its locale and the path without it. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  if (first && hasLocale(first) && first !== defaultLocale) {
    return { locale: first, path: `/${rest.join("/")}` };
  }
  return { locale: defaultLocale, path: pathname || "/" };
}

/** Canonical URL plus hreflang links for a page that exists in every language. */
export function languageAlternates(locale: Locale, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [htmlLang[l], localePath(l, path)]),
  );
  languages["x-default"] = path;
  return { canonical: localePath(locale, path), languages };
}

/**
 * Language used for headings and dates inside the CV itself. The PDF uses built-in
 * Latin fonts, so scripts they can't draw (Chinese, Hindi, Arabic) keep English headings
 * to keep the preview and the downloaded PDF identical.
 */
export const cvLocale = (locale: Locale): "en" | "es" | "fr" | "de" =>
  locale === "es" || locale === "fr" || locale === "de" ? locale : "en";
