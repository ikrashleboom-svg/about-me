"use client";

import { languages } from "@/lib/i18n";
import { rememberLang, useLang, useT } from "@/lib/language";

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
        <a
          key={code}
          href={`/${code}`}
          hrefLang={code}
          lang={code}
          aria-current={lang === code ? "page" : undefined}
          onClick={(event) => {
            rememberLang(code);
            // Stay on the same section: /ru#projects -> /en#projects.
            event.currentTarget.hash = window.location.hash;
          }}
          className="inline-flex min-h-[30px] min-w-9 items-center justify-center rounded-full px-2 text-[0.85rem] font-semibold text-muted no-underline hover:text-fg aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent"
        >
          {code.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
