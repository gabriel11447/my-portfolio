export interface Language {
  /** The language's own name for itself. */
  name: string;
  code: string;
  english: string;
  live: boolean;
}

export const languages: Language[] = [
  { name: "English", code: "en", english: "English", live: true },
  { name: "Español", code: "es", english: "Spanish", live: true },
  { name: "Português", code: "pt-BR", english: "Brazilian Portuguese", live: true },
  { name: "Français", code: "fr", english: "French", live: false },
  { name: "العربية", code: "ar", english: "Arabic", live: false },
  { name: "বাংলা", code: "bn", english: "Bengali", live: false },
  { name: "简体中文", code: "zh-Hans", english: "Simplified Chinese", live: false },
  { name: "繁體中文", code: "zh-Hant", english: "Traditional Chinese", live: false },
  { name: "Kreyòl ayisyen", code: "ht", english: "Haitian Creole", live: false },
  { name: "한국어", code: "ko", english: "Korean", live: false },
  { name: "Polski", code: "pl", english: "Polish", live: false },
  { name: "Русский", code: "ru", english: "Russian", live: false },
  { name: "اردو", code: "ur", english: "Urdu", live: false },
];
