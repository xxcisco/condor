import { createContext, useContext } from "react";
import { LANGUAGE_KEY } from "@/lib/sessionState";
import zh from "./zh.json";

export type Language = "en" | "zh";
export function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    if (saved === "en" || saved === "zh") return saved;
  } catch { /* Storage may be unavailable. */ }
  return typeof navigator !== "undefined" && /^zh(?:-|$)/i.test(navigator.language) ? "zh" : "en";
}
export const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({ language: "en", setLanguage: () => {} });
type Values = Record<string, string | number>;
function translator(messages: Record<string, string>) {
  return (key: string, values?: Values) => {
    const text = Object.hasOwn(messages, key) ? messages[key] : key;
    return values ? text.replace(/\{(\w+)\}/g, (token, name: string) => Object.hasOwn(values, name) ? String(values[name]) : token) : text;
  };
}
const translations = { en: translator({}), zh: translator(zh) };
export function useTranslation() { return translations[useContext(LanguageContext).language]; }
