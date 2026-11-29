"use client";

import { useSyncExternalStore } from "react";
import { useT } from "@/lib/language";

const noopSubscribe = () => () => {};

/** buildYear is rendered on the server; the browser shows the current year. */
export function SiteFooter({ buildYear }: { buildYear: number }) {
  const t = useT();
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );

  return (
    <footer className="mx-auto max-w-[960px] border-t border-line px-4 pt-6 pb-10 text-[0.9rem] text-muted">
      <p className="my-[1em]">
        &copy; {year} {t("name")}
      </p>
    </footer>
  );
}
