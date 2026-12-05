"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import greenhouse from "@/assets/greenhouse.jpg";
import { achievements, contacts, education, projects, pullRequests, skills } from "@/lib/content";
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
      <h2 id={headingId} className="mb-4 text-[1.75rem] leading-[1.2]">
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
      <h1 id="hero-title" className="mb-5 text-[clamp(2.1rem,6.5vw,3.5rem)] leading-[1.1]">
        {t("hero.greeting")} {t("name")}
      </h1>
      <p className="max-w-[60ch] border-l-2 border-accent pl-4 text-[1.15rem] text-muted">
        {t("hero.tagline")}
      </p>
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

const achievementImages = { "achievement-greenhouse": greenhouse };

export function Achievements() {
  const t = useT();

  return (
    <Section id="achievements" title="achievements.title">
      {achievements.map((item) => (
        <div
          key={item.id}
          className="grid gap-5 rounded-card border border-line bg-surface p-5 sm:grid-cols-[minmax(0,300px)_1fr]"
        >
          <Image
            src={achievementImages[item.id]}
            alt={t(item.alt)}
            sizes="(min-width: 640px) 300px, 100vw"
            className="h-auto w-full rounded-[4px]"
          />
          <div>
            <h3 className="mb-1 text-[1.15rem] leading-[1.2] font-bold">{t(item.title)}</h3>
            <p className="mb-3 font-medium text-accent">{t(item.meta)}</p>
            <p className="text-muted">{t(item.text)}</p>
          </div>
        </div>
      ))}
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
            className="rounded-[4px] border border-line bg-surface px-2.5 py-0.5 text-[0.95rem]"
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
            className="rounded-card border border-line bg-surface p-5 transition-colors duration-150 hover:border-accent motion-reduce:transition-none"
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

export function Process() {
  const t = useT();

  return (
    <Section id="process" title="process.title">
      <p className="my-4 max-w-[70ch]">{t("process.text")}</p>
      <ol className="grid gap-2">
        {pullRequests.map((pr) => (
          <li key={pr.number} className="grid grid-cols-[3rem_1fr] items-baseline">
            <span className="font-mono text-[0.9rem] text-muted">#{pr.number}</span>
            <a href={pr.href}>{t(pr.text)}</a>
          </li>
        ))}
      </ol>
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
