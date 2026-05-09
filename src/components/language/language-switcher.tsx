"use client";

import { Languages } from "lucide-react";

import { useLanguage } from "@/i18n/use-language";

import styles from "./language-switcher.module.css";

export function LanguageSwitcher() {
  const language = useLanguage((state) => state.language);

  const toggleLanguage = useLanguage((state) => state.toggleLanguage);

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className={styles.switcher}
      aria-label="Toggle language"
    >
      <Languages size={16} />

      <span>{language.toUpperCase()}</span>
    </button>
  );
}
