"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { SupportedLocale } from "@/lib/i18n";

interface LanguageContextValue {
  locale: SupportedLocale;
  setLocale: (next: SupportedLocale) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "jk_lang";
const COOKIE_NAME = "jk_lang";

function isValidLocale(val: string | null | undefined): val is SupportedLocale {
  return val === "en" || val === "or" || val === "hi";
}

export function LanguageProvider({
  initialLocale = "en",
  children,
}: {
  initialLocale?: SupportedLocale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<SupportedLocale>(initialLocale);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLocale(saved) && saved !== locale) {
        const timer = setTimeout(() => {
          setLocaleState(saved);
          document.documentElement.lang = saved;
        }, 0);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: SupportedLocale) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      document.cookie = `${COOKIE_NAME}=${next}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = next;
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
