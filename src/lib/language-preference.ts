import type { Lang } from "@/data/i18n";

export const LANGUAGE_KEY = "tonight-fr:language";

export function readLanguage(storage: Pick<Storage, "getItem">): Lang {
  try {
    const value = storage.getItem(LANGUAGE_KEY);
    return value === "en" || value === "de" ? value : "fr";
  } catch {
    return "fr";
  }
}

export function writeLanguage(storage: Pick<Storage, "setItem">, lang: Lang) {
  try {
    storage.setItem(LANGUAGE_KEY, lang);
  } catch {
    // The in-memory selection still works when browser storage is blocked.
  }
}
