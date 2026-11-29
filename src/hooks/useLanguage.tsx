import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "@/data/i18n";
import { readLanguage, writeLanguage } from "@/lib/language-preference";

type LanguageState = { lang: Lang; setLang: (lang: Lang) => void };
const LanguageContext = createContext<LanguageState | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, updateLang] = useState<Lang>("fr");

  useEffect(() => {
    try {
      updateLang(readLanguage(window.localStorage));
    } catch {
      // Browser settings can deny access to localStorage itself.
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    updateLang(next);
    try {
      writeLanguage(window.localStorage, next);
    } catch {
      // Keep the selection for this visit even without persistent storage.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  if (!language) throw new Error("useLanguage requires LanguageProvider");
  return language;
}
