import { useEffect, useState, type ReactNode } from "react";
import { initialLanguage, LanguageContext, type Language } from "@/lib/i18n";
import { LANGUAGE_KEY } from "@/lib/sessionState";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setCurrent] = useState(initialLanguage);
  useEffect(() => { document.documentElement.lang = language === "zh" ? "zh-CN" : "en"; }, [language]);
  function setLanguage(next: Language) {
    setCurrent(next);
    try { localStorage.setItem(LANGUAGE_KEY, next); } catch { /* Apply for this session. */ }
  }
  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}
