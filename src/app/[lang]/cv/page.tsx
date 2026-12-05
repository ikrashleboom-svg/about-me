import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { cv, cvContacts, cvPdfPath } from "@/lib/cv";
import { cvContentHash } from "@/lib/cv-hash";
import { isLang, languages, messages, type Lang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

async function getLang(params: Props["params"]): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return lang;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  const title = `${lang === "ru" ? "Резюме" : "CV"} — ${messages[lang].name}`;
  return {
    title,
    description: cv[lang].summary,
    alternates: {
      canonical: `/${lang}/cv`,
      languages: { ru: "/ru/cv", en: "/en/cv" },
    },
    other: { "cv-content-hash": cvContentHash(lang) },
  };
}

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-4 print:pt-2">
      <h2 className="mb-3 font-sans text-[0.8rem] font-bold tracking-[0.1em] text-accent uppercase print:mb-2">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function CvPage({ params }: Props) {
  const lang = await getLang(params);
  const data = cv[lang];
  const other = languages.find((code) => code !== lang)!;

  return (
    <>
      <nav
        aria-label={data.labels.navigation}
        className="mx-auto flex max-w-[820px] flex-wrap items-center gap-x-5 gap-y-2 px-4 pt-6 print:hidden"
      >
        <a href={`/${lang}`} className="mr-auto">
          ← {data.labels.back}
        </a>
        <a href={`/${other}/cv`} hrefLang={other} lang={other}>
          {data.labels.otherLanguage}
        </a>
        <a
          href={cvPdfPath(lang)}
          download
          className="rounded-card bg-accent px-4 py-2 font-semibold text-bg no-underline"
        >
          {data.labels.download}
        </a>
      </nav>

      <div className="px-4 print:px-0">
        <main
          id="main"
          className="mx-auto my-6 grid max-w-[820px] gap-6 rounded-card border border-line bg-surface px-6 py-8 sm:px-10 print:m-0 print:max-w-none print:gap-3 print:rounded-none print:border-0 print:p-0"
        >
          <header>
            <h1 className="text-[2.1rem] leading-[1.15]">{messages[lang].name}</h1>
            <p className="mt-1 text-[1.05rem] text-muted">{data.headline}</p>
            <ul
              aria-label={data.labels.contacts}
              className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.9rem]"
            >
              {cvContacts.map((contact) => (
                <li key={contact.href}>
                  <a href={contact.href}>{contact.label}</a>
                </li>
              ))}
            </ul>
          </header>

          <CvSection title={data.labels.summary}>
            <p>{data.summary}</p>
          </CvSection>

          <CvSection title={data.labels.education}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-bold">
                {data.education.school} — {data.education.program}
              </h3>
              <p className="text-muted">{data.education.period}</p>
            </div>
            <p className="mt-1">{data.education.details}</p>
          </CvSection>

          <CvSection title={data.labels.achievements}>
            {data.achievements.map((item) => (
              <div key={item.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-muted">{item.period}</p>
                </div>
                <p className="mt-1">{item.details}</p>
              </div>
            ))}
          </CvSection>

          <CvSection title={data.labels.projects}>
            <div className="grid gap-4 print:gap-2">
              {data.projects.map((project) => (
                <article key={project.name} className="print:break-inside-avoid">
                  <h3 className="font-bold">
                    <a href={project.href} className="text-fg">
                      {project.name}
                    </a>
                  </h3>
                  <p className="text-[0.9rem] text-muted">{project.stack}</p>
                  <p className="mt-1">{project.summary}</p>
                  {project.points.length > 0 && (
                    <ul className="mt-1 list-disc pl-5">
                      {project.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </CvSection>

          <CvSection title={data.labels.skills}>
            <dl className="grid gap-1.5 sm:grid-cols-[max-content_1fr] sm:gap-x-4">
              {data.skills.map((skill) => (
                <div key={skill.group} className="contents">
                  <dt className="font-semibold">{skill.group}</dt>
                  <dd className="mb-1 sm:mb-0">{skill.items}</dd>
                </div>
              ))}
            </dl>
          </CvSection>
        </main>
      </div>
    </>
  );
}
