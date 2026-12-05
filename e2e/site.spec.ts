import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** JS errors, console errors and failed requests (with their URL when known). */
function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // Keep every console error: some failed requests (like the favicon) only show up here.
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`HTTP ${response.status()} ${response.url()}`);
  });
  return errors;
}

const hasHorizontalOverflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

test.describe("content", () => {
  test("renders every section without console errors", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/ru");

    await expect(page).toHaveTitle("Азимбек Амандыков");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Привет, я Азимбек Амандыков");
    for (const name of [
      "Обо мне",
      "Образование",
      "Награды",
      "Навыки",
      "Проекты",
      "Как я работаю с Claude Code",
      "Контакты",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    await expect(page.locator("article")).toHaveCount(4);
    await expect(page.getByRole("heading", { level: 3, name: "E-Commerce Shopping Cart" })).toBeVisible();
    await expect(page.getByRole("img", { name: /GreenHouse/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Next\.js, TypeScript/ })).toHaveAttribute(
      "href",
      "https://github.com/ikrashleboom-svg/about-me/pull/4",
    );
    await expect(page.getByRole("link", { name: "Telegram" })).toHaveAttribute(
      "href",
      "https://t.me/aman1ykov_a",
    );
    await expect(page.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/%D0%B0%D0%B7%D0%B8%D0%BC%D0%B1%D0%B5%D0%BA-%D0%B0%D0%BC%D0%B0%D0%BD%D0%B4%D1%8B%D2%9B%D0%BE%D0%B2-1a295b3bb/",
    );
    expect(errors).toEqual([]);
  });

  test("has unique ids and valid in-page references", async ({ page }) => {
    await page.goto("/ru");
    const problems = await page.evaluate(() => {
      const found: string[] = [];
      const ids = [...document.querySelectorAll("[id]")].map((el) => el.id);
      ids
        .filter((id, index) => ids.indexOf(id) !== index)
        .forEach((id) => found.push(`duplicate id "${id}"`));

      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
        const target = link.getAttribute("href")!.slice(1);
        if (!target || !document.getElementById(target)) found.push(`broken anchor "#${target}"`);
      });

      document.querySelectorAll("[aria-labelledby], [aria-describedby]").forEach((el) => {
        const refs = [el.getAttribute("aria-labelledby"), el.getAttribute("aria-describedby")]
          .filter(Boolean)
          .join(" ")
          .split(/\s+/);
        refs
          .filter((ref) => !document.getElementById(ref))
          .forEach((ref) => found.push(`aria reference to missing id "${ref}"`));
      });
      return found;
    });
    expect(problems).toEqual([]);
  });
});

test.describe("layout", () => {
  test("has no horizontal overflow", async ({ page }) => {
    await page.goto("/ru");
    expect(await hasHorizontalOverflow(page)).toBe(false);
  });

  test("fits a 320px screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto("/ru");
    expect(await hasHorizontalOverflow(page)).toBe(false);
  });
});

test.describe("accessibility", () => {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`has no axe violations in the ${colorScheme} theme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto("/ru");
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
        .analyze();
      const summary = results.violations.map(
        (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
      );
      expect(summary).toEqual([]);
    });
  }

  test("skip link moves focus to the main content", async ({ page }) => {
    await page.goto("/ru");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Перейти к содержимому" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });
});

test.describe("language", () => {
  test("/ redirects by browser language", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/ru$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  });

  test.describe("with an English browser", () => {
    test.use({ locale: "en-US" });

    test("/ redirects to English", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL(/\/en$/);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hi, I'm Azimbek Amandykov");
    });
  });

  test("/en is served in English from the server", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page).toHaveTitle("Azimbek Amandykov");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /Software Engineering student/,
    );
    await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
    await expect(page.getByRole("link", { name: "EN", exact: true })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("links both languages for search engines", async ({ page }) => {
    await page.goto("/ru");
    const href = (hreflang: string) =>
      page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`).getAttribute("href");
    expect(await href("ru")).toBe("https://about-me-eight-theta.vercel.app/ru");
    expect(await href("en")).toBe("https://about-me-eight-theta.vercel.app/en");
    expect(await href("x-default")).toBe("https://about-me-eight-theta.vercel.app");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://about-me-eight-theta.vercel.app/ru",
    );
  });

  test("switch keeps the section and remembers the choice", async ({ page }) => {
    await page.goto("/ru#projects");
    await page.getByRole("link", { name: "EN", exact: true }).click();
    await expect(page).toHaveURL(/\/en#projects$/);
    await expect(page.getByRole("heading", { level: 2, name: "Projects" })).toBeVisible();

    // The Russian browser now gets English on "/" because of the saved choice.
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });

  test("unknown pages show the 404 page", async ({ page }) => {
    const response = await page.goto("/de");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Страница не найдена");
    await expect(page.getByRole("link", { name: "Home page" })).toHaveAttribute("href", "/en");
  });
});

test.describe("theme", () => {
  const darkBackground = "rgb(26, 25, 23)";
  const lightBackground = "rgb(247, 245, 240)";
  const background = (page: Page) =>
    page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  test("follows the system dark theme", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/ru");
    await expect(page.getByRole("button", { name: "Тёмная тема" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(await background(page)).toBe(darkBackground);
  });

  test("toggle switches the theme and remembers it", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/ru");
    const toggle = page.getByRole("button", { name: "Тёмная тема" });
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(await background(page)).toBe(lightBackground);

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    expect(await background(page)).toBe(darkBackground);

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  });
});

test.describe("metadata", () => {
  test("links an icon and a social preview that load", async ({ page, request }) => {
    await page.goto("/ru");
    const icon = await page.locator('link[rel="icon"]').getAttribute("href");
    const appleIcon = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
    const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Азимбек Амандыков");
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");

    // og:image is absolute (production URL); check the same path locally.
    const ogPath = new URL(ogImage!).pathname + new URL(ogImage!).search;
    for (const [url, type] of [
      [icon!, "image/svg+xml"],
      [appleIcon!, "image/png"],
      [ogPath, "image/png"],
    ]) {
      const response = await request.get(url);
      expect(response.status(), url).toBe(200);
      expect(response.headers()["content-type"], url).toContain(type);
    }
  });

  test("serves robots.txt and sitemap.xml", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("Sitemap: https://about-me-eight-theta.vercel.app/sitemap.xml");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    expect(xml).toContain("<loc>https://about-me-eight-theta.vercel.app/ru</loc>");
    expect(xml).toContain("<loc>https://about-me-eight-theta.vercel.app/en</loc>");
  });
});

test.describe("cv", () => {
  for (const lang of ["ru", "en"] as const) {
    test(`${lang} CV links a PDF that matches the current content`, async ({ page, request }) => {
      await page.goto(`/${lang}/cv`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        lang === "ru" ? "Азимбек Амандыков" : "Azimbek Amandykov",
      );

      const hash = await page.locator('meta[name="cv-content-hash"]').getAttribute("content");
      const manifest = await (await request.get("/cv/manifest.json")).json();
      expect(manifest[lang].hash, "The CV PDF is out of date: run `npm run cv:pdf`").toBe(hash);

      const download = page.getByRole("link", { name: lang === "ru" ? "Скачать PDF" : "Download PDF" });
      const pdf = await request.get((await download.getAttribute("href"))!);
      expect(pdf.status()).toBe(200);
      expect(pdf.headers()["content-type"]).toContain("application/pdf");
    });
  }

  for (const colorScheme of ["light", "dark"] as const) {
    test(`CV page has no axe violations in the ${colorScheme} theme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto("/ru/cv");
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
      expect(await hasHorizontalOverflow(page)).toBe(false);
    });
  }

  test("home page links to the CV", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("link", { name: "CV", exact: true }).click();
    await expect(page).toHaveURL(/\/en\/cv$/);
  });
});
