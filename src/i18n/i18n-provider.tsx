"use client";

import { createContext, useContext } from "react";

import { messages } from "./messages";

import { useLanguage, type Language } from "./use-language";

type I18nContextValue = {
  locale: Language;

  setLocale: (locale: Language) => void;

  toggleLanguage: () => void;

  t: typeof messages.pt;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const locale = useLanguage((state) => state.language);

  const setLocale = useLanguage((state) => state.setLanguage);

  const toggleLanguage = useLanguage((state) => state.toggleLanguage);

  const value = {
    locale,

    setLocale,

    toggleLanguage,

    t: messages[locale],
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useI18n must be used inside I18nProvider");
  }

  return context;
}
