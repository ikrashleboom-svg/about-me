"use client";

import { useT } from "@/lib/language";
import { toggleTheme, useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const t = useT();
  const isDark = useTheme() === "dark";

  return (
    <button
      type="button"
      aria-pressed={isDark}
      onClick={toggleTheme}
      className="size-9 cursor-pointer rounded-full border border-line bg-surface text-base leading-none text-fg hover:border-accent"
    >
      <span aria-hidden="true">{isDark ? "☀️" : "🌙"}</span>
      {/* Stable label: aria-pressed tells whether the dark theme is on. */}
      <span className="sr-only">{t("theme.toggle")}</span>
    </button>
  );
}
