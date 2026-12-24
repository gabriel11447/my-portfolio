"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { profile } from "@/data/profile";
import { transition } from "@/lib/transition";
import { en, type Copy } from "./en";
import { pt } from "./pt";

const languages = { en, pt };
export type Lang = keyof typeof languages;

const langOf = (path: string): Lang => (path.startsWith(pt.path) ? "pt" : "en");

interface Value {
  copy: Copy;
  /** The one the slider goes to. */
  other: Copy;
  /** True once the visitor has changed language on this page. */
  switched: boolean;
  swap: () => void;
}

const Context = createContext<Value | null>(null);

/**
 * Each language has a page of its own, so it can be linked, shared and found.
 * The slider swaps the words in place, so a game in progress stays in progress.
 */
export function LanguageProvider({ start, children }: { start: Lang; children: ReactNode }) {
  const [lang, setLang] = useState(start);
  const [switched, setSwitched] = useState(false);
  const copy = languages[lang];
  const next: Lang = lang === "en" ? "pt" : "en";
  const other = languages[next];

  useEffect(() => {
    document.documentElement.lang = copy.tag;
    document.title = `${profile.name}, ${copy.role}`;
  }, [copy]);

  // Back and forward can cross a change of language.
  useEffect(() => {
    const onPop = () => setLang(langOf(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const swap = useCallback(() => {
    transition(
      "language",
      () => {
        setLang(next);
        setSwitched(true);
      },
      holdPlace(),
    );
    window.history.replaceState(null, "", languages[next].path + window.location.hash);
  }, [next]);

  const value = useMemo(() => ({ copy, other, switched, swap }), [copy, other, switched, swap]);
  return <Context value={value}>{children}</Context>;
}

/**
 * The same text is longer in one language than in the other. This remembers how
 * far through which section the reader is, and returns a way back to it.
 */
function holdPlace() {
  const line = window.innerHeight * 0.3;
  const section = [...document.querySelectorAll("body > header, main > section, footer")].find(
    (el) => el.getBoundingClientRect().bottom > line,
  );
  if (!section) return () => {};
  const { top, height } = section.getBoundingClientRect();
  const through = (line - top) / height;
  return () => {
    const now = section.getBoundingClientRect();
    const by = now.top + through * now.height - line;
    if (window.scrollY > 0) window.scrollBy({ top: by, behavior: "instant" });
  };
}

export function useLanguage() {
  const value = useContext(Context);
  if (!value) throw new Error("useLanguage needs a LanguageProvider above it");
  return value;
}

export const useCopy = () => useLanguage().copy;
