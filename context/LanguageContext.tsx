"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { type Locale, type Translations, getTranslations } from "@/lib/translations";

interface LanguageContextType {
  locale: Locale;
  t: Translations;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const saved = localStorage.getItem("smg-lang") as Locale | null;
    if (saved === "en" || saved === "fa") {
      setLocale(saved);
      return;
    }

    const browserLocale = navigator.language.toLowerCase();
    if (browserLocale.startsWith("fa") || browserLocale.startsWith("ar")) {
      setLocale("fa");
    }
  }, []);

  useEffect(() => {
    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
    localStorage.setItem("smg-lang", locale);
  }, [locale]);

  const toggleLanguage = useCallback(() => {
    setLocale((prev) => (prev === "en" ? "fa" : "en"));
  }, []);

  const t = getTranslations(locale);

  return (
    <LanguageContext.Provider value={{ locale, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
