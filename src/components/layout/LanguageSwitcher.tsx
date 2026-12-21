"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils/cn";

export function LanguageSwitcher({ className = "flex" }: { className?: string }) {
  const t = useTranslations("language");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className={cn("items-center", className)}>
      <ul className="flex items-center gap-0.5">
        {routing.locales.map((l, i) => {
          const active = l === locale;
          return (
            <li key={l} className="flex items-center">
              {i > 0 && <span aria-hidden className="mx-1 h-3 w-px bg-line-strong" />}
              <Link
                href={pathname}
                locale={l}
                scroll={false}
                hrefLang={l}
                lang={l}
                aria-current={active ? "true" : undefined}
                aria-label={active ? t(l) : t("switchTo", { language: t(l) })}
                className={cn(
                  "inline-flex min-h-11 min-w-9 items-center justify-center text-[0.72rem] font-semibold tracking-[0.2em] uppercase transition-colors duration-300",
                  active ? "text-foreground" : "text-foreground-muted hover:text-foreground",
                )}
              >
                {l}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
