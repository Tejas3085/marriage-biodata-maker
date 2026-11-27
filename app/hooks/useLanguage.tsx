"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export const LANGUAGES = [
  { code: "en", label: "English", name: "English" },
  { code: "hi", label: "हिन्दी", name: "Hindi" },
  { code: "mr", label: "मराठी", name: "Marathi" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

type LanguageContextType = {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  translationsForm: any | null;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

function isLanguageCode(value: string | null): value is LanguageCode {
  return LANGUAGES.some((language) => language.code === value);
}

function getSavedLanguage(): LanguageCode {
  try {
    const savedLanguage = localStorage.getItem("language");
    return isLanguageCode(savedLanguage) ? savedLanguage : "en";
  } catch {
    return "en";
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(getSavedLanguage);
  const [translationsForm, setTranslationsForm] = useState<any | null>(null);

  const setLanguage = useCallback((nextLanguage: LanguageCode) => {
    setTranslationsForm(null);
    setLanguageState(nextLanguage);
    try {
      localStorage.setItem("language", nextLanguage);
    } catch {
      // The selected language still works for this session if storage is unavailable.
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setTranslationsForm(null);

    fetch(`/formLang/${language}.json`, {
      cache: "force-cache",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Could not load ${language} form labels`);
        return response.json();
      })
      .then((data) => setTranslationsForm(data))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error("Unable to load biodata form language", error);
      });

    return () => controller.abort();
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.body.setAttribute("data-lang", language);
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, translationsForm }),
    [language, setLanguage, translationsForm]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguageContext = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguageContext must be used within LanguageProvider");
  return context;
};
