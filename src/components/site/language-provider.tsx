"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Locale = "pt" | "en";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pt");

  useEffect(() => {
    const savedLocale = window.localStorage.getItem("site-locale");
    if (savedLocale === "pt" || savedLocale === "en") {
      setLocaleState(savedLocale);
    }
  }, []);

  function setLocale(locale: Locale) {
    setLocaleState(locale);
    window.localStorage.setItem("site-locale", locale);
  }

  function toggleLocale() {
    setLocale(locale === "pt" ? "en" : "pt");
  }

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      toggleLocale,
    }),
    [locale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
