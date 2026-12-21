"use client";

import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { siteConfig } from "@/content/site";

const subscribe = () => () => {};

/** Copyright line. The year is read on the client so a static page never shows a stale year. */
export function CurrentYear() {
  const t = useTranslations("footer");
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => null);
  return (
    <span suppressHydrationWarning>
      {t("rights", { year: year ?? "", brand: siteConfig.name }).replace("  ", " ")}
    </span>
  );
}
