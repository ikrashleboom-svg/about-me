import type { Metadata } from "next";
import Link from "next/link";
import { themeInitScript } from "@/lib/theme-init";
import "./globals.css";

// Shown for any URL that matches no route. It bypasses the [lang] layout, so
// it is bilingual and applies the stored theme itself.

export const metadata: Metadata = {
  title: "404 — Страница не найдена · Page not found",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <main className="mx-auto grid min-h-svh max-w-[960px] content-center gap-10 px-4 py-16">
          <section>
            <p className="mb-2 text-[1.15rem] font-semibold text-accent">404</p>
            <h1 className="mb-4 text-[clamp(2rem,6vw,3.25rem)] leading-[1.2] font-bold">
              Страница не найдена
            </h1>
            <p className="mb-4 text-muted">Такой страницы нет. Вернитесь на главную:</p>
            <Link href="/ru">На главную</Link>
          </section>
          <section lang="en" className="border-t border-line pt-10">
            <h2 className="mb-4 text-[1.6rem] leading-[1.2] font-bold">Page not found</h2>
            <p className="mb-4 text-muted">This page doesn&apos;t exist. Go back to the home page:</p>
            <Link href="/en">Home page</Link>
          </section>
        </main>
      </body>
    </html>
  );
}
