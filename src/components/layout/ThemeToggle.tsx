"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils/cn";

const subscribe = () => () => {};

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("theme");
  const { resolvedTheme, setTheme } = useTheme();
  // Only render theme-dependent UI after hydration to avoid mismatches.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = mounted && resolvedTheme === "dark";

  function toggle() {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      root.classList.add("theme-transition");
      window.setTimeout(() => root.classList.remove("theme-transition"), 500);
    }
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mounted ? (isDark ? t("switchToLight") : t("switchToDark")) : t("toggle")}
      className={cn(
        "relative inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors duration-300 hover:bg-surface-muted",
        className,
      )}
    >
      <Sun
        aria-hidden
        strokeWidth={1.4}
        className={cn(
          "absolute size-[1.15rem] transition-all duration-500 ease-luxe",
          isDark ? "scale-50 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100",
        )}
      />
      <Moon
        aria-hidden
        strokeWidth={1.4}
        className={cn(
          "absolute size-[1.05rem] transition-all duration-500 ease-luxe",
          isDark ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0",
        )}
      />
    </button>
  );
}
