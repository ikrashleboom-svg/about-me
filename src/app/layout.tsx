import type { ReactNode } from "react";
import { themeInitScript } from "@/lib/theme-init";
import "./globals.css";

// <title> and <meta name="description"> are rendered by DocumentLanguage so
// they follow the RU/EN switch; the server renders the Russian version.

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script sets data-theme before hydration, and the language
    // switch updates lang, so attributes on <html> may differ from the server.
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
