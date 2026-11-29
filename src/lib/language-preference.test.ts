import { describe, expect, it } from "vitest";
import { LANGUAGE_KEY, readLanguage, writeLanguage } from "./language-preference";

describe("language preference", () => {
  it.each(["fr", "de", "en"] as const)("restores %s after a fresh read", (lang) => {
    const values = new Map<string, string>();
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => {
        values.set(key, value);
      },
    };
    writeLanguage(storage, lang);
    expect(values.get(LANGUAGE_KEY)).toBe(lang);
    expect(readLanguage(storage)).toBe(lang);
  });

  it.each([null, "es", "", "EN"])("defaults to French for %s", (value) => {
    expect(readLanguage({ getItem: () => value })).toBe("fr");
  });

  it("does not break navigation when storage is unavailable", () => {
    const storage = {
      getItem: (): string | null => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(readLanguage(storage)).toBe("fr");
    expect(() => writeLanguage(storage, "de")).not.toThrow();
  });
});
