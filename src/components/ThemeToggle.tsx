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
      className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-fg hover:border-accent"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        )}
      </svg>
      {/* Stable label: aria-pressed tells whether the dark theme is on. */}
      <span className="sr-only">{t("theme.toggle")}</span>
    </button>
  );
}
