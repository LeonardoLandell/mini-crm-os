"use client";

import { create } from "zustand";

export type Language = "pt" | "en";

type LanguageStore = {
  language: Language;

  setLanguage: (language: Language) => void;

  toggleLanguage: () => void;
};

export const useLanguage = create<LanguageStore>((set) => ({
  language: "pt",

  setLanguage: (language) =>
    set({
      language,
    }),

  toggleLanguage: () =>
    set((state) => ({
      language: state.language === "pt" ? "en" : "pt",
    })),
}));
