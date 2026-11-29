"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { useI18n } from "./I18nProvider";
import { type Locale, isEnglishOnlyPath, localeNames, localePath, locales, splitLocale } from "@/lib/i18n";

export function BrandIcon({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? "brand-icon brand-icon-small" : "brand-icon"}>
      <Image src="/icon.svg" alt="" width={34} height={34} priority />
    </span>
  );
}

export function Logo() {
  const { href } = useI18n();
  return (
    <Link href={href("/")} className="logo">
      <BrandIcon />
      CVBuilder Tool
    </Link>
  );
}

/** Dropdown that switches to the same page in another language. */
export function LanguageSwitcher() {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const change = (next: Locale) => {
    const { path } = splitLocale(pathname);
    // Guides only exist in English; send other languages to their home page instead.
    const target = next !== "en" && isEnglishOnlyPath(path) ? "/" : path;
    router.push(localePath(next, target));
  };
  return (
    <label className="lang-switch">
      <Globe size={15} aria-hidden="true" />
      <span className="sr-only">{dict.nav.language}</span>
      <select value={locale} onChange={(e) => change(e.target.value as Locale)} aria-label={dict.nav.language}>
        {locales.map((l) => (
          <option key={l} value={l} lang={l}>
            {localeNames[l]}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { dict, href } = useI18n();
  const t = dict.nav;
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Logo />
        <nav
          className={open ? "nav-links open" : "nav-links"}
          aria-label={t.mainNav}
        >
          <Link onClick={() => setOpen(false)} href={href("/templates")}>
            {t.templates}
          </Link>
          <Link onClick={() => setOpen(false)} href={`${href("/")}#features`}>
            {t.features}
          </Link>
          <Link onClick={() => setOpen(false)} href="/guides">
            {t.guides}
          </Link>
          <Link onClick={() => setOpen(false)} href={href("/about")}>
            {t.about}
          </Link>
          <LanguageSwitcher />
          <Link
            onClick={() => setOpen(false)}
            href={href("/builder")}
            className="button small"
          >
            {t.build} <span className="arrow">→</span>
          </Link>
        </nav>
        <button
          className="menu"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? t.closeNav : t.openNav}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
