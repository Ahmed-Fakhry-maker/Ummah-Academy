import { renderToString } from "react-dom/server";
import App from "./App";
import { LanguageProvider, localizedContent } from "./language";
import { FACEBOOK_URL } from "./data";

export function render(language: "ar" | "en") {
  const { content, programs } = localizedContent(language);
  return {
    html: renderToString(<LanguageProvider initialLanguage={language}><App /></LanguageProvider>),
    title: language === "ar"
      ? "تعليم القرآن والعربية أونلاين | أكاديمية أمة"
      : "Online Quran & Arabic Classes | Ummah Academy",
    description: language === "ar"
      ? "تعلّم القرآن والتجويد واللغة العربية والدراسات الإسلامية في حصص فردية عبر الإنترنت للأطفال والكبار. معلمون متخصصون ومواعيد مرنة. احجز حصة تجريبية مجانية."
      : "Learn Quran, Tajweed, Arabic and Islamic studies with live online lessons for children and adults. Flexible schedules and specialist teachers. Book a free trial.",
    name: content.brand.arabic,
    programs,
    social: FACEBOOK_URL,
  };
}
