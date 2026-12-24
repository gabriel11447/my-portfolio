import type { Copy } from "@/i18n/en";

export interface Language {
  /** The language's own name for itself. */
  name: string;
  code: keyof Copy["reach"]["languages"];
  live: boolean;
}

export const languages: Language[] = [
  { name: "English", code: "en", live: true },
  { name: "Español", code: "es", live: true },
  { name: "Português", code: "pt-BR", live: true },
  { name: "Français", code: "fr", live: false },
  { name: "العربية", code: "ar", live: false },
  { name: "বাংলা", code: "bn", live: false },
  { name: "简体中文", code: "zh-Hans", live: false },
  { name: "繁體中文", code: "zh-Hant", live: false },
  { name: "Kreyòl ayisyen", code: "ht", live: false },
  { name: "한국어", code: "ko", live: false },
  { name: "Polski", code: "pl", live: false },
  { name: "Русский", code: "ru", live: false },
  { name: "اردو", code: "ur", live: false },
];
