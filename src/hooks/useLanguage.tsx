import { createContext, useContext, useState, type ReactNode } from "react";
import type { Lang } from "@/data/i18n";

type LanguageState = { lang: Lang; setLang: (lang: Lang) => void };
const LanguageContext = createContext<LanguageState | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");
  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  if (!language) throw new Error("useLanguage requires LanguageProvider");
  return language;
}
