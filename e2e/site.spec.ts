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
    await page.goto("/");

    await expect(page).toHaveTitle("Азимбек Амандыков");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Привет, я Азимбек Амандыков");
    for (const name of ["Обо мне", "Навыки", "Проекты", "Контакты"]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    await expect(page.locator("article")).toHaveCount(3);
    await expect(page.getByRole("link", { name: "Telegram" })).toHaveAttribute(
      "href",
      "https://t.me/aman1ykov_a",
    );
    expect(errors).toEqual([]);
  });

  test("has unique ids and valid in-page references", async ({ page }) => {
    await page.goto("/");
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
    await page.goto("/");
    expect(await hasHorizontalOverflow(page)).toBe(false);
  });

  test("fits a 320px screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto("/");
    expect(await hasHorizontalOverflow(page)).toBe(false);
  });
});

test.describe("accessibility", () => {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`has no axe violations in the ${colorScheme} theme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto("/");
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
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Перейти к содержимому" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });
});

test.describe("language", () => {
  test("switches to English and remembers the choice", async ({ page }) => {
    await page.goto("/");
    const en = page.getByRole("button", { name: "EN", exact: true });
    await expect(en).toHaveAttribute("aria-pressed", "false");

    await en.click();
    const expectEnglish = async () => {
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hi, I'm Azimbek Amandykov");
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(page).toHaveTitle("Azimbek Amandykov");
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        /Software Engineering student/,
      );
      await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
      await expect(page.getByRole("button", { name: "EN", exact: true })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    };
    await expectEnglish();

    await page.reload();
    await expectEnglish();
  });

  test.describe("with an English browser", () => {
    test.use({ locale: "en-US" });

    test("picks English automatically", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hi, I'm Azimbek Amandykov");
    });
  });
});

test.describe("theme", () => {
  const darkBackground = "rgb(20, 22, 26)";
  const lightBackground = "rgb(251, 250, 247)";
  const background = (page: Page) =>
    page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  test("follows the system dark theme", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Тёмная тема" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(await background(page)).toBe(darkBackground);
  });

  test("toggle switches the theme and remembers it", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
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
    await page.goto("/");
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
    expect(await sitemap.text()).toContain("<loc>https://about-me-eight-theta.vercel.app</loc>");
  });
});
