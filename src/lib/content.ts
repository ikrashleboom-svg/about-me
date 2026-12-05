import type { MessageKey } from "./i18n";

export const education = {
  university: "Astana IT University",
  program: "education.program",
  text: "education.text",
} as const satisfies Record<string, string>;

export const skills = ["Java", "JavaScript", "HTML/CSS", "Git"] as const;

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
    href: "https://github.com/ikrashleboom-svg/about-me",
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
  { href: "#skills", label: "nav.skills" },
  { href: "#projects", label: "nav.projects" },
  { href: "#contact", label: "nav.contact" },
];
