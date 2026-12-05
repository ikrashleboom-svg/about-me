import { createHash } from "node:crypto";
import { cv, cvContacts } from "./cv";
import { messages, type Lang } from "./i18n";

/**
 * Fingerprint of everything printed in the CV of one language. The CV page
 * exposes it in a <meta> tag and `npm run cv:pdf` stores it next to the
 * PDFs, so a test can tell when the PDFs are older than the data.
 */
export function cvContentHash(lang: Lang): string {
  const content = JSON.stringify({ name: messages[lang].name, cv: cv[lang], contacts: cvContacts });
  return createHash("sha256").update(content).digest("hex").slice(0, 16);
}
