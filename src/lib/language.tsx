"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";
import { defaultLang, LANG_COOKIE, messages, type Lang, type MessageKey } from "./i18n";

const LangContext = createContext<Lang>(defaultLang);

/** The language comes from the URL (/ru or /en) and is set by the layout. */
export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext value={lang}>{children}</LangContext>;
}

export function useLang(): Lang {
  return useContext(LangContext);
}

export function useT() {
  const lang = useLang();
  return useCallback((key: MessageKey) => messages[lang][key], [lang]);
}

/** Remember the choice so that "/" opens this language next time. */
export function rememberLang(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}
