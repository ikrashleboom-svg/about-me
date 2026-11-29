"use client";

import { languages } from "@/lib/i18n";
import { setLang, useLang, useT } from "@/lib/language";

export function LanguageSwitch() {
  const lang = useLang();
  const t = useT();

  return (
    <div
      role="group"
      aria-label={t("lang.label")}
      className="inline-flex rounded-full border border-line bg-surface p-0.5"
    >
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className="min-h-[30px] min-w-9 cursor-pointer rounded-full px-2 text-[0.85rem] font-semibold text-muted hover:text-fg aria-pressed:bg-accent-soft aria-pressed:text-accent"
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
