import type { MessageKey } from "./i18n";

export const education = {
  university: "Astana IT University",
  program: "education.program",
  text: "education.text",
} as const satisfies Record<string, string>;

export const skills = ["Java", "C++", "JavaScript", "HTML/CSS", "Git"] as const;

export const achievements = [
  {
    id: "achievement-greenhouse",
    title: "achievements.greenhouse.title",
    meta: "achievements.greenhouse.meta",
    text: "achievements.greenhouse.text",
    alt: "achievements.greenhouse.alt",
  },
] as const satisfies Record<string, string>[];

const repo = "https://github.com/ikrashleboom-svg/about-me";

/** Pull requests of this site that show how it is built. */
export const pullRequests: { number: number; text: MessageKey; href: string }[] = (
  [
    [1, "process.pr1"],
    [4, "process.pr4"],
    [5, "process.pr5"],
    [6, "process.pr6"],
    [7, "process.pr7"],
  ] as const
).map(([number, text]) => ({ number, text, href: `${repo}/pull/${number}` }));

type Project = {
  id: string;
  title: MessageKey;
  text: MessageKey;
  href: string;
};

export const projects: Project[] = [
  {
    id: "project-sdp",
    title: "projects.sdp.title",
    text: "projects.sdp.text",
    href: "https://github.com/satiristica/sdp-final",
  },
  {
    id: "project-sheker",
    title: "projects.sheker.title",
    text: "projects.sheker.text",
    href: "https://github.com/ikrashleboom-svg/midterm-web",
  },
  {
    id: "project-site",
    title: "projects.site.title",
    text: "projects.site.text",
    href: repo,
  },
  {
    id: "project-builder",
    title: "projects.builder.title",
    text: "projects.builder.text",
    href: "https://github.com/ikrashleboom-svg/coffee-builder-pattern",
  },
];

export const contacts = [
  { label: "Telegram", href: "https://t.me/aman1ykov_a" },
  { label: "Email", href: "mailto:azimbekamandykov@gmail.com" },
  {
    label: "LinkedIn",
    // The profile URL contains Cyrillic letters; keep it percent-encoded.
    href: encodeURI("https://www.linkedin.com/in/азимбек-амандықов-1a295b3bb/"),
  },
  { label: "GitHub", href: "https://github.com/ikrashleboom-svg" },
] as const;

export const navItems: { href: string; label: MessageKey }[] = [
  { href: "#about", label: "nav.about" },
  { href: "#education", label: "nav.education" },
  { href: "#achievements", label: "nav.achievements" },
  { href: "#skills", label: "nav.skills" },
  { href: "#projects", label: "nav.projects" },
  { href: "#process", label: "nav.process" },
  { href: "#contact", label: "nav.contact" },
];
