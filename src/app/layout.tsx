import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Азимбек Амандыков",
  description:
    "Азимбек Амандыков — студент Software Engineering в Astana IT University: навыки, проекты и контакты.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
