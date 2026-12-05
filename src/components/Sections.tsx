"use client";

import type { ReactNode } from "react";
import { contacts, education, projects, skills } from "@/lib/content";
import type { MessageKey } from "@/lib/i18n";
import { useLang, useT } from "@/lib/language";

function Section({ id, title, children }: { id: string; title: MessageKey; children: ReactNode }) {
  const t = useT();
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-16 border-t border-line py-12"
    >
      <h2 id={headingId} className="mb-4 text-[1.6rem] leading-[1.2] font-bold">
        {t(title)}
      </h2>
      {children}
    </section>
  );
}

export function Hero() {
  const t = useT();

  return (
    <section aria-labelledby="hero-title" className="pt-18 pb-14">
      <h1
        id="hero-title"
        className="mb-4 text-[clamp(2rem,6vw,3.25rem)] leading-[1.2] font-bold"
      >
        {t("hero.greeting")} <span className="text-accent">{t("name")}</span>
      </h1>
      <p className="max-w-[60ch] text-[1.15rem] text-muted">{t("hero.tagline")}</p>
    </section>
  );
}

export function About() {
  const t = useT();

  return (
    <Section id="about" title="about.title">
      <p className="my-4">{t("about.p1")}</p>
      <p className="my-4">{t("about.p2")}</p>
    </Section>
  );
}

export function Education() {
  const t = useT();

  return (
    <Section id="education" title="education.title">
      <div className="rounded-card border border-line bg-surface p-5">
        <h3 className="mb-1 text-[1.15rem] leading-[1.2] font-bold">{education.university}</h3>
        <p className="mb-3 font-medium text-accent">{t(education.program)}</p>
        <p className="text-muted">{t(education.text)}</p>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="skills.title">
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full bg-accent-soft px-3 py-1 text-[0.95rem] font-medium text-accent"
          >
            {skill}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Projects() {
  const t = useT();

  return (
    <Section id="projects" title="projects.title">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
        {projects.map((project) => (
          <article
            key={project.id}
            className="rounded-card border border-line bg-surface p-5 transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <h3 id={project.id} className="mb-2 text-[1.15rem] leading-[1.2] font-bold">
              {t(project.title)}
            </h3>
            <p className="mb-3 text-muted">{t(project.text)}</p>
            {/* Every card has the same link text; the title tells them apart. */}
            <a href={project.href} aria-describedby={project.id}>
              {t("projects.link")}
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  const t = useT();
  const lang = useLang();
  const linkClass =
    "inline-block rounded-card border border-line bg-surface px-4 py-2 no-underline hover:border-accent";

  return (
    <Section id="contact" title="contact.title">
      <p className="my-4">{t("contact.text")}</p>
      <ul className="flex flex-wrap gap-3">
        <li>
          <a
            href={`/${lang}/cv`}
            className="inline-block rounded-card bg-accent px-4 py-2 font-semibold text-bg no-underline"
          >
            {t("contact.cv")}
          </a>
        </li>
        {contacts.map((contact) => (
          <li key={contact.label}>
            <a href={contact.href} className={linkClass}>
              {contact.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
