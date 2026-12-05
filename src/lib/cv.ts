import type { Lang } from "./i18n";

// Content of the CV at /ru/cv and /en/cv and of the PDFs in public/cv/.
// After editing, run `npm run cv:pdf`: CI fails while the PDFs are stale.

type CvProject = {
  name: string;
  stack: string;
  summary: string;
  points: string[];
  href: string;
};

type Cv = {
  headline: string;
  labels: {
    navigation: string;
    contacts: string;
    summary: string;
    education: string;
    achievements: string;
    projects: string;
    skills: string;
    back: string;
    download: string;
    otherLanguage: string;
  };
  summary: string;
  education: { school: string; program: string; period: string; details: string };
  achievements: { name: string; period: string; details: string }[];
  projects: CvProject[];
  skills: { group: string; items: string }[];
};

export const cvContacts = [
  { label: "azimbekamandykov@gmail.com", href: "mailto:azimbekamandykov@gmail.com" },
  { label: "t.me/aman1ykov_a", href: "https://t.me/aman1ykov_a" },
  {
    label: "linkedin.com/in/азимбек-амандықов-1a295b3bb",
    href: encodeURI("https://www.linkedin.com/in/азимбек-амандықов-1a295b3bb/"),
  },
  { label: "github.com/ikrashleboom-svg", href: "https://github.com/ikrashleboom-svg" },
  { label: "about-me-eight-theta.vercel.app", href: "https://about-me-eight-theta.vercel.app" },
];

export const cvPdfPath = (lang: Lang) => `/cv/azimbek-amandykov-cv-${lang}.pdf`;

const links = {
  sdp: "https://github.com/satiristica/sdp-final",
  site: "https://github.com/ikrashleboom-svg/about-me",
  sheker: "https://github.com/ikrashleboom-svg/midterm-web",
  builder: "https://github.com/ikrashleboom-svg/coffee-builder-pattern",
};

export const cv: Record<Lang, Cv> = {
  ru: {
    headline: "Студент Software Engineering · веб-разработка и Java",
    labels: {
      navigation: "Резюме",
      contacts: "Контакты",
      summary: "О себе",
      education: "Образование",
      achievements: "Награды",
      projects: "Проекты",
      skills: "Навыки",
      back: "На главную",
      download: "Скачать PDF",
      otherLanguage: "English version",
    },
    summary:
      "Студент второго курса Software Engineering в Astana IT University. Делаю сайты на HTML, CSS, JavaScript и Next.js, пишу учебные проекты на Java с паттернами проектирования. Осваиваю разработку с AI-ассистентом Claude Code: от code review и тестов доступности до CI и деплоя.",
    education: {
      school: "Astana IT University",
      program: "Software Engineering",
      period: "2025 – 2028",
      details:
        "Группа SE-2539. Профильные курсы: веб-разработка, Software Design Patterns, проектирование и анализ алгоритмов.",
    },
    achievements: [
      {
        name: "Smart City Kyzylorda Hackathon — 2-е место",
        period: "2022",
        details:
          "Направление «Моделирование». Команда GreenHouse: макет умной теплицы; весь код на C++ писал я.",
      },
    ],
    projects: [
      {
        name: "E-Commerce Shopping Cart",
        stack: "Java 21, JavaFX, SQLite (JDBC), AspectJ, Gradle",
        summary:
          "Финальный проект курса Software Design Patterns: магазин одежды с JavaFX-интерфейсом, команда из трёх человек.",
        points: [
          "Реализовал паттерн Adapter: данные внешнего поставщика превращаются в товары каталога.",
          "Реализовал паттерн Observer: корзина пересчитывается, когда поставщик меняет цены.",
        ],
        href: links.sdp,
      },
      {
        name: "Личный сайт",
        stack: "Next.js, TypeScript, Tailwind CSS, Playwright, GitHub Actions, Vercel",
        summary: "Сайт-визитка с резюме, сделанный вместе с Claude Code через pull request'ы с ревью.",
        points: [
          "Русская и английская версии (/ru и /en), светлая и тёмная темы, адаптивная вёрстка от 320px.",
          "Доступность по WCAG 2.1 AA, проверяется axe-core; CI на каждый PR: линтер, типы, сборка и end-to-end тесты.",
        ],
        href: links.site,
      },
      {
        name: "Sheker Coffee",
        stack: "HTML, CSS, Bootstrap, JavaScript, jQuery",
        summary: "Сайт кофейни в AITU из шести страниц. Команда из трёх человек.",
        points: [
          "Сделал главную страницу, шапку, навигацию и основные стили.",
          "Добавил светлую/тёмную тему и контрастную версию для слабовидящих с сохранением в localStorage.",
        ],
        href: links.sheker,
      },
      {
        name: "Coffee Builder",
        stack: "Java",
        summary:
          "Паттерн Builder на примере заказа кофе: одни и те же шаги собирают заказ или текстовый чек.",
        points: [],
        href: links.builder,
      },
    ],
    skills: [
      { group: "Языки", items: "Java, C++, JavaScript, TypeScript, HTML, CSS" },
      {
        group: "Фреймворки и библиотеки",
        items: "Next.js, React, Tailwind CSS, Bootstrap, jQuery, JavaFX",
      },
      { group: "Инструменты", items: "Git, GitHub, GitHub Actions, Playwright, Gradle, Vercel" },
      {
        group: "Подходы",
        items:
          "Паттерны (Builder, Strategy, Adapter, Observer), доступность (WCAG), code review, разработка с Claude Code",
      },
    ],
  },
  en: {
    headline: "Software Engineering student · Web development and Java",
    labels: {
      navigation: "CV",
      contacts: "Contacts",
      summary: "Summary",
      education: "Education",
      achievements: "Awards",
      projects: "Projects",
      skills: "Skills",
      back: "Home page",
      download: "Download PDF",
      otherLanguage: "Русская версия",
    },
    summary:
      "Second-year Software Engineering student at Astana IT University. I build websites with HTML, CSS, JavaScript and Next.js and write Java course projects around design patterns. I practise AI-assisted development with Claude Code, from code review and accessibility testing to CI and deployment.",
    education: {
      school: "Astana IT University",
      program: "Software Engineering",
      period: "2025 – 2028",
      details:
        "Group SE-2539. Core courses: web development, Software Design Patterns, design and analysis of algorithms.",
    },
    achievements: [
      {
        name: "Smart City Kyzylorda Hackathon — 2nd place",
        period: "2022",
        details:
          "Modelling track. Team GreenHouse: a smart greenhouse model; I wrote all of its code in C++.",
      },
    ],
    projects: [
      {
        name: "E-Commerce Shopping Cart",
        stack: "Java 21, JavaFX, SQLite (JDBC), AspectJ, Gradle",
        summary:
          "Final project for the Software Design Patterns course: a clothing store with a console and a graphical interface. Team of three.",
        points: [
          "Implemented the Adapter pattern that turns external supplier rows into catalog products.",
          "Implemented the Observer pattern so the cart recalculates when the supplier changes prices.",
        ],
        href: links.sdp,
      },
      {
        name: "Personal website",
        stack: "Next.js, TypeScript, Tailwind CSS, Playwright, GitHub Actions, Vercel",
        summary: "Portfolio site with this CV, built with Claude Code through reviewed pull requests.",
        points: [
          "Russian and English versions (/ru and /en), light and dark themes, responsive down to 320px.",
          "WCAG 2.1 AA accessibility checked with axe-core; CI on every PR: lint, type check, build and end-to-end tests.",
        ],
        href: links.site,
      },
      {
        name: "Sheker Coffee",
        stack: "HTML, CSS, Bootstrap, JavaScript, jQuery",
        summary: "Six-page website for a coffee stand at AITU. Team of three.",
        points: [
          "Built the home page, header, navigation and main styles.",
          "Added a light/dark theme and a high-contrast version for visually impaired users, saved in localStorage.",
        ],
        href: links.sheker,
      },
      {
        name: "Coffee Builder",
        stack: "Java",
        summary:
          "Builder pattern using a coffee order: the same steps produce either an order object or a text receipt.",
        points: [],
        href: links.builder,
      },
    ],
    skills: [
      { group: "Languages", items: "Java, C++, JavaScript, TypeScript, HTML, CSS" },
      {
        group: "Frameworks and libraries",
        items: "Next.js, React, Tailwind CSS, Bootstrap, jQuery, JavaFX",
      },
      { group: "Tools", items: "Git, GitHub, GitHub Actions, Playwright, Gradle, Vercel" },
      {
        group: "Practices",
        items:
          "Design patterns (Builder, Strategy, Adapter, Observer), accessibility (WCAG), code review, AI-assisted development with Claude Code",
      },
    ],
  },
};
