export const languages = ["ru", "en"] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = "ru";

/** Cookie with the language the visitor picked; the proxy reads it on "/". */
export const LANG_COOKIE = "lang";

export const ogLocale: Record<Lang, string> = { ru: "ru_RU", en: "en_US" };

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (languages as readonly string[]).includes(value);
}

const ru = {
  "meta.title": "Азимбек Амандыков",
  "meta.description":
    "Азимбек Амандыков — студент Software Engineering в Astana IT University: навыки, проекты и контакты.",
  skip: "Перейти к содержимому",
  "nav.label": "Основная навигация",
  "nav.about": "Обо мне",
  "nav.education": "Образование",
  "nav.skills": "Навыки",
  "nav.achievements": "Награды",
  "nav.process": "Как я работаю",
  "nav.projects": "Проекты",
  "nav.contact": "Контакты",
  "lang.label": "Язык",
  "theme.toggle": "Тёмная тема",
  name: "Азимбек Амандыков",
  "hero.greeting": "Привет, я",
  "hero.tagline":
    "Студент 2 курса Software Engineering в Astana IT University. Изучаю веб-разработку и AI-ассистированную разработку с Claude Code.",
  "about.title": "Обо мне",
  "about.p1":
    "Учусь на втором курсе Software Engineering в Astana IT University. Делаю сайты на HTML, CSS и JavaScript, а на Java пишу учебные проекты и разбираю паттерны проектирования.",
  "about.p2":
    "Сейчас осваиваю разработку вместе с Claude Code: эта страница сделана с ним — от первой вёрстки до code review, перевода на английский и деплоя.",
  "skills.title": "Навыки",
  "education.title": "Образование",
  "education.program": "Software Engineering · 2025–2028 · группа SE-2539",
  "education.text":
    "Сейчас на втором курсе. Профильные курсы: веб-разработка, паттерны проектирования (Software Design Patterns), проектирование и анализ алгоритмов.",
  "achievements.title": "Награды",
  "achievements.greenhouse.title": "Smart City Kyzylorda Hackathon",
  "achievements.greenhouse.meta": "2-е место · направление «Моделирование» · 2022",
  "achievements.greenhouse.text":
    "Областной хакатон IT-проектов в Кызылорде. Наша команда GreenHouse собрала макет умной теплицы с подсветкой, вентилятором, поливом и LCD-дисплеем. Я отвечал за код и написал его целиком на C++. Приз — 50 000 ₸.",
  "achievements.greenhouse.alt":
    "Макет умной теплицы GreenHouse: прозрачный корпус с LED-подсветкой, вентилятором и LCD-дисплеем, рядом ёмкость с водой для полива и провода к плате",
  "process.title": "Как я работаю с Claude Code",
  "process.text":
    "Этот сайт я делаю вместе с Claude Code так же, как работают в команде: каждая задача — отдельная ветка и pull request с описанием, CI проверяет линтер, типы, сборку и тесты, а в main нельзя попасть без зелёных проверок. Процесс видно по pull request'ам:",
  "process.pr1": "Первая версия страницы и code review: вёрстка на 375px, доступность, переводы",
  "process.pr4": "Переезд на Next.js, TypeScript и Tailwind CSS без потери контента и дизайна",
  "process.pr5": "CI в GitHub Actions: end-to-end тесты Playwright и проверка доступности axe",
  "process.pr6":
    "Русская и английская версии на своих адресах и резюме, PDF которого CI держит актуальным",
  "process.pr7": "Новая палитра с проверкой контраста по WCAG AA",
  "projects.title": "Проекты",
  "projects.link": "Исходный код",
  "projects.sdp.title": "E-Commerce Shopping Cart",
  "projects.sdp.text":
    "Финальный проект курса Software Design Patterns: магазин одежды на Java 21 с консольным и JavaFX-интерфейсом, SQLite и AspectJ. Команда из трёх человек; моя часть — паттерны Adapter (каталог поставщика) и Observer (цены в корзине обновляются сами).",
  "projects.site.title": "Эта страница",
  "projects.site.text":
    "Личная страница на Next.js (App Router), TypeScript и Tailwind CSS: два языка, светлая и тёмная темы.",
  "projects.sheker.title": "Sheker Coffee",
  "projects.sheker.text":
    "Командный сайт кофейни в AITU: шесть страниц на HTML, CSS, Bootstrap и jQuery. Моя часть — главная страница, стили, светлая/тёмная тема и версия для слабовидящих.",
  "projects.builder.title": "Coffee Builder",
  "projects.builder.text":
    "Учебный проект на Java: паттерн Builder на примере заказа кофе. Из одних и тех же шагов собирается и объект заказа, и текстовый чек.",
  "contact.title": "Контакты",
  "contact.cv": "Резюме",
  "contact.text": "Ищу стажировку в веб- или AI-разработке. Напишите мне — отвечу всем:",
} as const;

export type MessageKey = keyof typeof ru;

// Typed against the Russian keys: a missing or extra key fails `npm run build`.
const en: Record<MessageKey, string> = {
  "meta.title": "Azimbek Amandykov",
  "meta.description":
    "Azimbek Amandykov, Software Engineering student at Astana IT University: skills, projects and contacts.",
  skip: "Skip to content",
  "nav.label": "Main navigation",
  "nav.about": "About",
  "nav.education": "Education",
  "nav.skills": "Skills",
  "nav.achievements": "Awards",
  "nav.process": "How I work",
  "nav.projects": "Projects",
  "nav.contact": "Contact",
  "lang.label": "Language",
  "theme.toggle": "Dark theme",
  name: "Azimbek Amandykov",
  "hero.greeting": "Hi, I'm",
  "hero.tagline":
    "2nd-year Software Engineering student at Astana IT University, learning web development and AI-assisted development with Claude Code.",
  "about.title": "About me",
  "about.p1":
    "I'm a second-year Software Engineering student at Astana IT University. I build websites with HTML, CSS and JavaScript, and use Java for course projects and design patterns.",
  "about.p2":
    "Right now I'm learning to build software together with Claude Code: this page was made with it, from the first layout to code review, the English translation and deployment.",
  "skills.title": "Skills",
  "education.title": "Education",
  "education.program": "Software Engineering · 2025–2028 · group SE-2539",
  "education.text":
    "Currently in my second year. Core courses: web development, Software Design Patterns, and design and analysis of algorithms.",
  "achievements.title": "Awards",
  "achievements.greenhouse.title": "Smart City Kyzylorda Hackathon",
  "achievements.greenhouse.meta": "2nd place · Modelling track · 2022",
  "achievements.greenhouse.text":
    "Regional IT project hackathon in Kyzylorda. Our team GreenHouse built a smart greenhouse model with lighting, a fan, watering and an LCD display. I was responsible for the code and wrote all of it in C++. Prize: 50,000 KZT.",
  "achievements.greenhouse.alt":
    "GreenHouse smart greenhouse model: a transparent case with LED lighting, a fan and an LCD display, next to a water tank for watering and wires to the board",
  "process.title": "How I work with Claude Code",
  "process.text":
    "I build this site with Claude Code the way a team works: every task gets its own branch and a pull request with a description, CI runs lint, type checks, the build and tests, and nothing reaches main without green checks. The pull requests show the process:",
  "process.pr1":
    "First version of the page and code review: 375px layout, accessibility, translations",
  "process.pr4": "Move to Next.js, TypeScript and Tailwind CSS keeping all content and design",
  "process.pr5": "CI in GitHub Actions: Playwright end-to-end tests and axe accessibility checks",
  "process.pr6":
    "Russian and English versions at their own URLs and a CV whose PDF CI keeps up to date",
  "process.pr7": "New palette with WCAG AA contrast checks",
  "projects.title": "Projects",
  "projects.link": "Source code",
  "projects.sdp.title": "E-Commerce Shopping Cart",
  "projects.sdp.text":
    "Final project for the Software Design Patterns course: a clothing store in Java 21 with a console and a JavaFX interface, SQLite and AspectJ. Team of three; my part was the Adapter (supplier catalog) and Observer (cart prices update automatically) patterns.",
  "projects.site.title": "This page",
  "projects.site.text":
    "A personal page built with Next.js (App Router), TypeScript and Tailwind CSS, with two languages and light and dark themes.",
  "projects.sheker.title": "Sheker Coffee",
  "projects.sheker.text":
    "Team website for a coffee stand at AITU: six pages in HTML, CSS, Bootstrap and jQuery. My part: the home page, styles, the light/dark theme and a version for visually impaired users.",
  "projects.builder.title": "Coffee Builder",
  "projects.builder.text":
    "Java course project on the Builder pattern using a coffee order: the same steps produce either an order object or a text receipt.",
  "contact.title": "Contact",
  "contact.cv": "CV",
  "contact.text":
    "I'm looking for an internship in web or AI development. Drop me a line — I reply to everyone:",
};

export const messages: Record<Lang, Record<MessageKey, string>> = { ru, en };
