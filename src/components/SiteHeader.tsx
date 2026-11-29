"use client";

import { navItems } from "@/lib/content";
import { useT } from "@/lib/language";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const t = useT();

  return (
    <>
      <a
        href="#main"
        className="absolute top-2 left-4 z-20 -translate-y-[150%] rounded-card bg-accent px-4 py-2 font-semibold text-bg focus:translate-y-0"
      >
        {t("skip")}
      </a>
      <header className="sticky top-0 z-10 border-b border-line bg-bg/88 backdrop-blur-[8px]">
        <nav
          aria-label={t("nav.label")}
          className="mx-auto flex max-w-[960px] flex-wrap items-center gap-4 px-4 py-3"
        >
          <a
            href="#main"
            className="min-w-0 flex-[1_1_0] leading-[1.25] font-bold text-fg no-underline"
          >
            {t("name")}
          </a>
          <ul className="flex flex-wrap gap-x-4 max-[600px]:order-3 max-[600px]:w-full">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-block py-1.5 text-muted no-underline hover:text-fg"
                >
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitch />
          <ThemeToggle />
        </nav>
      </header>
    </>
  );
}
