"use client";

import { Menu } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useTranslations } from "next-intl";
import { useCallback, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils/cn";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNavigation } from "./MobileNavigation";
import { ThemeToggle } from "./ThemeToggle";
import { isActive, primaryNav } from "./nav";

const MENU_ID = "mobile-navigation";

export function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    // Tuck the header away while scrolling down; reveal on scroll up.
    setHidden(y > 320 && y > previous + 4);
    if (y < previous - 4) setHidden(false);
  });

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ease-luxe",
          scrolled
            ? "border-b border-line bg-background/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Container size="wide" className="flex h-20 items-center justify-between gap-3 sm:gap-6">
          <Link href="/" aria-label={t("homeLabel", { brand: siteConfig.name })} className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label={t("primary")} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {primaryNav.slice(1).map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-10 items-center rounded-full px-4 text-[0.95rem] font-semibold transition-colors duration-300",
                        active
                          ? "bg-saffron-soft text-foreground"
                          : "text-foreground-muted hover:bg-surface-muted hover:text-foreground",
                      )}
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <LanguageSwitcher className="hidden sm:flex" />
            <ThemeToggle />
            <div className="ml-2 hidden sm:block">
              <ButtonLink href="/menu" icon={false} className="min-h-11! px-6!">
                {t("order")}
              </ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls={MENU_ID}
              aria-label={t("openMenu")}
              className="inline-flex size-11 items-center justify-center rounded-full hover:bg-surface-muted xl:hidden"
            >
              <Menu aria-hidden strokeWidth={1.25} className="size-6" />
            </button>
          </div>
        </Container>
      </motion.header>
      <MobileNavigation id={MENU_ID} open={open} onClose={close} pathname={pathname} />
    </>
  );
}
