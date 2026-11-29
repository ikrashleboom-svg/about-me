"use client";

import { useCallback, useSyncExternalStore } from "react";
import { defaultLang, isLang, messages, type Lang, type MessageKey } from "./i18n";

const STORAGE_KEY = "about-me-lang";
const listeners = new Set<() => void>();
// Remembers the choice for this visit even when localStorage is unavailable.
let chosen: Lang | null = null;

function readLang(): Lang {
  if (chosen) return chosen;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    /* storage unavailable */
  }
  return navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLang(lang: Lang) {
  chosen = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage unavailable: the choice just won't persist */
  }
  listeners.forEach((listener) => listener());
}

/** Active language: Russian on the server, then the stored or browser language. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, readLang, () => defaultLang);
}

export function useT() {
  const lang = useLang();
  return useCallback((key: MessageKey) => messages[lang][key], [lang]);
}
