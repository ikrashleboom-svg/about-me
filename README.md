# about-me

Personal "About me" page and CV of Azimbek Amandykov: who I am, what I study, my skills, projects and how to reach me.
The site is available in Russian and English, has light and dark themes and works on screens down to 320px.

**Live:** https://about-me-eight-theta.vercel.app · **CV:** [/en/cv](https://about-me-eight-theta.vercel.app/en/cv), [/ru/cv](https://about-me-eight-theta.vercel.app/ru/cv)

## Pages

| URL | What it is |
| --- | --- |
| `/` | Redirects to `/ru` or `/en`: the saved choice, else the browser language (Kazakh opens Russian) |
| `/ru`, `/en` | Home page in Russian / English, prerendered |
| `/ru/cv`, `/en/cv` | CV for the screen and for printing, with a PDF download |
| `/cv/*.pdf` | CV PDFs generated from the CV pages |
| anything else | Bilingual 404 page |

## Stack

- **Next.js 16** (App Router), statically prerendered; `proxy.ts` only redirects `/`
- **React 19** and **TypeScript**
- **Tailwind CSS 4**: design tokens are CSS variables exposed as theme colors
- **ESLint** with `eslint-config-next` (Core Web Vitals, TypeScript and accessibility rules)
- **Playwright** and **axe-core** for end-to-end and accessibility tests
- **GitHub Actions** for CI, **Vercel** for hosting

## Project structure

```
src/
  proxy.ts             Redirects / to /ru or /en
  app/
    [lang]/
      layout.tsx       Root layout per language: <html lang>, metadata, hreflang, theme script
      page.tsx         Home page
      cv/page.tsx      CV page (screen and A4 print)
      opengraph-image.tsx  Link preview image for social networks
    global-not-found.tsx  Bilingual 404 page
    globals.css        Design tokens (light/dark), base and print styles
    icon.svg           Favicon; apple-icon.tsx renders the iOS icon
    robots.ts, sitemap.ts  robots.txt and sitemap.xml
  components/
    SiteHeader.tsx     Skip link, navigation, language switch, theme toggle
    Sections.tsx       Hero, About, Education, Skills, Projects, Contact
    SiteFooter.tsx     Footer with the current year
    LanguageSwitch.tsx RU/EN links
    ThemeToggle.tsx    Dark theme toggle
  lib/
    i18n.ts            Home page copy in Russian and English
    content.ts         Education, skills, projects, contacts and navigation
    cv.ts              CV content in Russian and English
    cv-hash.ts         Content hash that keeps the PDFs in sync with cv.ts
    language.tsx       Language context (from the URL) and the saved choice
    theme.ts           Theme store (stored choice, else system setting)
    theme-init.ts      Script that applies the stored theme before first paint
    site.ts            Public site URL
public/cv/             Generated CV PDFs and their manifest
scripts/
  generate-cv-pdf.mjs  Prints the CV pages to PDF
e2e/
  site.spec.ts         End-to-end tests (Playwright + axe)
.github/workflows/
  ci.yml               CI: lint, typecheck, build, e2e tests
```

## Run locally

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/ikrashleboom-svg/about-me.git
cd about-me
npm install
npm run dev
# open http://localhost:3000
```

## Scripts

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Start the development server                   |
| `npm run build`     | Production build, including the TypeScript check |
| `npm run start`     | Serve the production build                     |
| `npm run lint`      | Run ESLint                                     |
| `npm run typecheck` | Type-check without building                    |
| `npm run test:e2e`  | End-to-end tests against the production build (run `npm run build` first) |
| `npm run cv:pdf`    | Build and regenerate the CV PDFs in `public/cv/` |

## Tests and CI

`e2e/site.spec.ts` checks the production build in Chromium at 375px and 1200px:

- every section renders with no console errors or failed requests;
- `/` redirects by browser language and saved choice; `/ru` and `/en` have the right `lang`,
  title, `hreflang` and canonical links; the switch keeps the current section; unknown URLs get the 404 page;
- the CV PDFs match the current `cv.ts` content and download; the CV page has no axe violations;
- ids are unique and every `#anchor` and `aria-*` reference points to an existing element;
- no horizontal scroll, including at 320px;
- no axe-core violations (WCAG 2.1 AA) in the light and dark themes; the skip link works;
- the theme toggle and the system theme;
- the icon, link preview image, `robots.txt` and `sitemap.xml` load.

Run them locally:

```bash
npx playwright install chromium   # once
npm run build
npm run test:e2e
```

GitHub Actions (`.github/workflows/ci.yml`) runs lint, typecheck, build and these tests on every
pull request and every push to `main`. If a run fails, the Playwright report is attached to it.

## Editing content

1. **Text:** edit `src/lib/i18n.ts`. The English dictionary is typed against the Russian keys,
   so a missing or extra translation fails `npm run build`.
2. **Skills, projects, contacts:** edit `src/lib/content.ts`. A new project needs a title and
   text key in both languages in `i18n.ts`.
3. **CV:** edit `src/lib/cv.ts`, then run `npm run cv:pdf` and commit the new PDFs.
   CI fails while the PDFs are older than `cv.ts`, with a message saying to run this command.
   The script needs Chromium: `npx playwright install chromium` once.
4. **Colors:** edit the tokens at the top of `src/app/globals.css` (light and dark values).

## Deployment

The site is deployed on [Vercel](https://vercel.com): https://about-me-eight-theta.vercel.app

- Every push to `main` is deployed to production; other branches get preview deployments.
- `vercel.json` tells Vercel to build the project as Next.js with `npm run build`.
  If the build fails (for example, a missing translation), the deployment is not published.

## How it was built

This page was built with [Claude Code](https://claude.com/claude-code), an AI coding assistant that
worked directly in this repository from plain-language requests:

1. **First version.** From "create a branch, make small commits and open a PR", Claude Code created
   `feature/about-page`, built the page step by step (skeleton → styles → sections → theme toggle)
   and opened a pull request describing the changes.
2. **Browser checks.** Every change was checked in headless Chromium (Playwright): screenshots at
   phone and desktop widths, horizontal scroll and console errors.
3. **Code review.** Asked to "review it like an experienced reviewer", Claude Code ran an axe-core
   accessibility audit (WCAG 2.1 AA) at 375px and found low contrast, small tap targets, ARIA issues
   in the toggle, a missing English version and no build. It fixed each one in a separate commit,
   re-checked it and summarized the fixes in the PR.
4. **Real content and deployment.** It filled in the personal details and projects, fixed the Vercel
   404 (production was deploying an empty `main`) and added the deploy configuration.
5. **Migration to Next.js.** The static HTML/CSS/JS site was rewritten with Next.js, TypeScript and
   Tailwind CSS while keeping the content, design, RU/EN switch and dark theme. Old and new versions
   were compared side by side with screenshots and layout measurements before the old files were removed.
6. **CI and tests.** Playwright and axe-core tests run in GitHub Actions on every pull request; their
   first run caught a missing favicon. `main` is protected: changes go through pull requests with green checks.
7. **Languages as pages and a CV.** Russian and English moved to `/ru` and `/en`, and Claude Code wrote
   the CV from the projects in this account's repositories, with PDFs that CI keeps in sync.

A human set the tasks and made the decisions; the commit history shows every step.
