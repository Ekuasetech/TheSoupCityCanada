"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils/cn";
import { ButtonLink } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { isActive, primaryNav } from "./nav";

const EASE = [0.22, 1, 0.36, 1] as const;

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
  id: string;
}

export function MobileNavigation({ open, onClose, pathname, id }: MobileNavigationProps) {
  const t = useTranslations();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock scroll, close on Escape, trap focus inside the drawer.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-[#1c1715]/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            id={id}
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.menuLabel")}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-background shadow-lift"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex h-20 items-center justify-between px-6">
              <span className="eyebrow">{t("nav.menuLabel")}</span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t("nav.closeMenu")}
                className="inline-flex size-11 items-center justify-center rounded-full hover:bg-surface-muted"
              >
                <X aria-hidden strokeWidth={1.25} className="size-6" />
              </button>
            </div>

            <nav aria-label={t("nav.primary")} className="flex-1 overflow-y-auto px-6 pt-4">
              <motion.ul
                className="flex flex-col"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
              >
                {primaryNav.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      className="border-b border-line"
                      variants={{
                        hidden: { opacity: 0, x: 24 },
                        show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between py-4 font-display text-[1.9rem] leading-tight font-semibold transition-colors",
                          active ? "text-foreground" : "text-foreground-muted hover:text-foreground",
                        )}
                      >
                        {t(`nav.${item.key}`)}
                        {active && <span aria-hidden className="size-2.5 rounded-full bg-pepper" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </nav>

            <div className="flex flex-col gap-6 border-t border-line px-6 py-6">
              <ButtonLink href="/menu" onClick={onClose} className="w-full">
                {t("nav.order")}
              </ButtonLink>
              <div className="flex items-center justify-between">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
              <p className="text-xs tracking-wide text-foreground-muted">
                {t("common.serviceArea")}
                {siteConfig.contact.email && (
                  <>
                    {" · "}
                    <a className="link-underline" href={`mailto:${siteConfig.contact.email}`}>
                      {siteConfig.contact.email}
                    </a>
                  </>
                )}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
