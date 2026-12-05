import type { MetadataRoute } from "next";
import { languages } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = {
    languages: Object.fromEntries(languages.map((lang) => [lang, `${SITE_URL}/${lang}`])),
  };
  return languages.map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates,
  }));
}
