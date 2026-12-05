import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { messages } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { themeInitScript } from "@/lib/theme-init";
import "./globals.css";

// <title> and <meta name="description"> are rendered by DocumentLanguage so
// they follow the RU/EN switch; the server renders the Russian version.
// Link previews (Open Graph) are read by crawlers without JS, so they use
// the Russian text with English as the alternate locale.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: messages.ru.name,
    title: messages.ru["meta.title"],
    description: messages.ru["meta.description"],
    locale: "ru_RU",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: messages.ru["meta.title"],
    description: messages.ru["meta.description"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#14161a" },
  ],
};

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
