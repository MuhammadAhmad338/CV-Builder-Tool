"use client";
import { createContext, useContext } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import { type Locale, localePath } from "@/lib/i18n";

/** Only the strings client components need are sent to the browser. */
export type ClientDictionary = Pick<Dictionary, "nav" | "templates" | "builder" | "chat">;

type Value = { locale: Locale; dict: ClientDictionary };
const I18nContext = createContext<Value | null>(null);

export function I18nProvider({ locale, dict, children }: Value & { children: React.ReactNode }) {
  return <I18nContext.Provider value={{ locale, dict }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return { ...value, href: (path: string) => localePath(value.locale, path) };
}
