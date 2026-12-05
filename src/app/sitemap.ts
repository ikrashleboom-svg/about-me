import type { MetadataRoute } from "next";
import { languages } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

// Home pages and CV pages, each with its other-language alternate.
const paths = [
  { path: "", priority: 1 },
  { path: "/cv", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap(({ path, priority }) => {
    const alternates = {
      languages: Object.fromEntries(
        languages.map((lang) => [lang, `${SITE_URL}/${lang}${path}`]),
      ),
    };
    return languages.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority,
      alternates,
    }));
  });
}
