import type { ReactNode } from "react";
import "./globals.css";

// <title> and <meta name="description"> are rendered by DocumentLanguage so
// they follow the RU/EN switch; the server renders the Russian version.

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
