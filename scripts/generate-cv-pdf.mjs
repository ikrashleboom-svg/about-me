// Prints /ru/cv and /en/cv of the production build to public/cv/*.pdf and
// records the content hash of each page in public/cv/manifest.json.
// Usage: npm run cv:pdf (builds first). Needs a Chromium for Playwright:
// `npx playwright install chromium`, or set PLAYWRIGHT_CHROMIUM_EXECUTABLE.
import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright-core";

const port = 3100;
const origin = `http://localhost:${port}`;
const languages = ["ru", "en"];
const outDir = join(import.meta.dirname, "..", "public", "cv");

// A server left on this port would serve an older build: refuse to reuse it.
try {
  await fetch(origin);
  throw new Error(`Port ${port} is already in use; stop that server and try again.`);
} catch (error) {
  if (error instanceof Error && error.message.startsWith("Port")) throw error;
}

// Run next directly in its own process group so that stopping the group
// also stops the next-server child process.
const nextBin = join(import.meta.dirname, "..", "node_modules", ".bin", "next");
const server = spawn(nextBin, ["start", "-p", String(port)], { stdio: "ignore", detached: true });
const stopServer = () => {
  try {
    process.kill(-server.pid, "SIGTERM");
  } catch {
    /* already stopped */
  }
};

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      if ((await fetch(`${origin}/ru/cv`)).ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Server did not start on ${origin}`);
}

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
  });
  const page = await browser.newPage();
  const manifest = {};

  for (const lang of languages) {
    await page.goto(`${origin}/${lang}/cv`, { waitUntil: "networkidle" });
    const hash = await page.getAttribute('meta[name="cv-content-hash"]', "content");
    if (!hash) throw new Error(`/${lang}/cv has no cv-content-hash meta tag`);

    const file = `azimbek-amandykov-cv-${lang}.pdf`;
    await page.pdf({ path: join(outDir, file), preferCSSPageSize: true, printBackground: true });
    manifest[lang] = { file, hash };
    console.log(`public/cv/${file}  (content ${hash})`);
  }

  await writeFile(join(outDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
} finally {
  await browser?.close();
  stopServer();
}
