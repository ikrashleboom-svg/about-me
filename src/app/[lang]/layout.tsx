import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLang, languages, messages, ogLocale } from "@/lib/i18n";
import { LanguageProvider } from "@/lib/language";
import { SITE_URL } from "@/lib/site";
import { themeInitScript } from "@/lib/theme-init";
import "../globals.css";

type Props = { params: Promise<{ lang: string }> };

// /ru and /en are prerendered; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = messages[lang];

  return {
    metadataBase: new URL(SITE_URL),
    title: t["meta.title"],
    description: t["meta.description"],
    alternates: {
      canonical: `/${lang}`,
      languages: { ru: "/ru", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      siteName: t.name,
      title: t["meta.title"],
      description: t["meta.description"],
      locale: ogLocale[lang],
      alternateLocale: languages.filter((other) => other !== lang).map((other) => ogLocale[other]),
    },
    twitter: {
      card: "summary_large_image",
      title: t["meta.title"],
      description: t["meta.description"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1917" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: Props & { children: ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    // The theme script sets data-theme before hydration, so the attributes
    // on <html> may differ from the server render.
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <LanguageProvider lang={lang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
