import { NextResponse, type NextRequest } from "next/server";
import { isLang, LANG_COOKIE, type Lang } from "@/lib/i18n";

/** Visitor's language: the saved choice, else the best match in Accept-Language. */
function preferredLang(request: NextRequest): Lang {
  const saved = request.cookies.get(LANG_COOKIE)?.value;
  if (isLang(saved)) return saved;

  const ranked = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { base: tag.toLowerCase().split("-")[0], q: q ? Number(q.slice(2)) : 1 };
    })
    .filter((entry) => entry.base && !Number.isNaN(entry.q))
    .sort((a, b) => b.q - a.q);

  for (const { base } of ranked) {
    // Kazakh-speaking visitors usually read Russian more easily than English.
    if (base === "ru" || base === "kk") return "ru";
    if (base === "en") return "en";
  }
  return "en";
}

export function proxy(request: NextRequest) {
  const response = NextResponse.redirect(new URL(`/${preferredLang(request)}`, request.url));
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

// Only the bare root needs a redirect; /ru and /en are static pages.
export const config = { matcher: "/" };
