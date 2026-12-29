"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { copy, t, type Copy, type Locale } from "../_lib/content";

type LanguageContextValue = {
  locale: Locale;
  toggleLocale: () => void;
  translate: (entry: Copy) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("sq");

  const toggleLocale = useCallback(() => {
    setLocale((current) => (current === "sq" ? "en" : "sq"));
  }, []);

  const translate = useCallback((entry: Copy) => t(entry, locale), [locale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t(copy.documentTitle, locale);
  }, [locale]);

  const value = useMemo(
    () => ({ locale, toggleLocale, translate }),
    [locale, toggleLocale, translate],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

export function T({ sq, en }: Copy) {
  const { translate } = useLanguage();
  return translate({ sq, en });
}
