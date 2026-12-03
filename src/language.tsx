import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { originalContent } from "./content";
import { faqs, lessonCount, pricingPlans, programs } from "./data";
import { english } from "./english";

type Language = "en" | "ar";
const storageKey = "ummah-academy-language";

function readLanguage(): Language {
  try {
    return localStorage.getItem(storageKey) === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}

// Translate content data once per language, keeping IDs, prices and URLs intact.
function translateContent<T>(value: T): T {
  if (typeof value === "string") return (english[value] ?? value) as T;
  if (Array.isArray(value)) return value.map(translateContent) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, translateContent(item)]),
    ) as T;
  }
  return value;
}

function localizedContent(language: Language) {
  return {
    language,
    t: (text: string) => language === "en" ? english[text] ?? text : text,
    content: language === "en" ? translateContent(originalContent) : originalContent,
    programs: language === "en" ? translateContent(programs) : programs,
    pricingPlans: language === "en" ? translateContent(pricingPlans) : pricingPlans,
    faqs: language === "en" ? translateContent(faqs) : faqs,
    lessonCount: (count: number) => language === "en"
      ? `${count} ${count === 1 ? "lesson" : "lessons"}`
      : lessonCount(count),
  };
}

type LanguageContextValue = ReturnType<typeof localizedContent> & {
  setLanguage: (language: Language) => void;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode; }) {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const value = useMemo(() => ({ ...localizedContent(language), setLanguage }), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = language === "en"
      ? "Ummah Academy | Quran, Arabic & Islamic Studies"
      : "أكاديمية أمة | Ummah Academy — لتعليم القرآن واللغة العربية والدراسات الإسلامية";
    document.querySelector('meta[name="description"]')?.setAttribute("content", value.content.hero.description);
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // Switching languages still works when browser storage is unavailable.
    }
  }, [language, value.content.hero.description]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage requires a LanguageProvider");
  return context;
}

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="language-toggle" data-language={language} role="group" aria-label={language === "en" ? "Site language" : "لغة الموقع"} dir="ltr">
      <span className="language-toggle-slider" aria-hidden="true" />
      <button type="button" lang="en" aria-label="English" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
      <button type="button" lang="ar" aria-label="العربية" aria-pressed={language === "ar"} onClick={() => setLanguage("ar")}>AR</button>
    </div>
  );
}
