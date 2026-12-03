import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { originalContent } from "./content";
import { faqs, lessonCount, pricingPlans, programs } from "./data";
import { english } from "./english";

type Language = "en" | "ar";

function readLanguage(): Language {
  return typeof window !== "undefined" && window.location.pathname.startsWith("/en") ? "en" : "ar";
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

export function localizedContent(language: Language) {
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

export function LanguageProvider({ children, initialLanguage }: { children: ReactNode; initialLanguage?: Language; }) {
  const [language, setLanguage] = useState<Language>(initialLanguage ?? readLanguage);
  const value = useMemo(() => ({ ...localizedContent(language), setLanguage }), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage requires a LanguageProvider");
  return context;
}

export function LanguageToggle() {
  const { language } = useLanguage();
  return (
    <div className="language-toggle" data-language={language} role="group" aria-label={language === "en" ? "Site language" : "لغة الموقع"} dir="ltr">
      <span className="language-toggle-slider" aria-hidden="true" />
      <a href="/en/" lang="en" hrefLang="en" aria-label="English" aria-current={language === "en" ? "page" : undefined}>EN</a>
      <a href="/" lang="ar" hrefLang="ar" aria-label="العربية" aria-current={language === "ar" ? "page" : undefined}>AR</a>
    </div>
  );
}
