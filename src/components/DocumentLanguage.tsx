"use client";

import { useEffect } from "react";
import { useLang, useT } from "@/lib/language";

/**
 * Keeps <html lang>, the title and the meta description in the active language.
 * React hoists <title> and <meta> into <head>, on the server and on updates.
 */
export function DocumentLanguage() {
  const lang = useLang();
  const t = useT();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <title>{t("meta.title")}</title>
      <meta name="description" content={t("meta.description")} />
    </>
  );
}
