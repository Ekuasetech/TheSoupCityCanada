"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/content/gallery";
import { BLUR_DATA_URL } from "@/components/ui/FramedImage";
import { cn } from "@/lib/utils/cn";

interface LightboxProps {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const control =
  "inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20";

export function GalleryLightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const t = useTranslations();
  const locale = useLocale();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const open = index !== null;
  const item = open ? items[index] : null;

  // Keyboard navigation, scroll lock and focus trap.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") onNavigate((index! + 1) % items.length);
      else if (event.key === "ArrowLeft") onNavigate((index! - 1 + items.length) % items.length);
      else if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])");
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
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, index, items.length, onClose, onNavigate]);

  const alt = item ? (locale === "fr" ? item.image.alt.fr : item.image.alt.en) : "";

  return (
    <AnimatePresence onExitComplete={() => setZoomed(false)}>
      {item && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t("gallery.lightbox")}
          tabIndex={-1}
          className="fixed inset-0 z-[80] flex flex-col bg-[#0d1310]/95 text-white outline-none backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
            <p className="text-sm font-bold text-white/80" aria-live="polite">
              {t(`gallery.categories.${item.category}`)} ·{" "}
              {t("gallery.counter", { current: index! + 1, total: items.length })}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={control}
                onClick={() => setZoomed((z) => !z)}
                aria-pressed={zoomed}
                aria-label={zoomed ? t("gallery.zoomOut") : t("gallery.zoomIn")}
              >
                {zoomed ? <ZoomOut aria-hidden className="size-5" /> : <ZoomIn aria-hidden className="size-5" />}
              </button>
              <button type="button" className={control} onClick={onClose} aria-label={t("common.close")}>
                <X aria-hidden className="size-5" />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.figure
                key={item.id}
                layoutId={`gallery-${item.id}`}
                className={cn("relative h-full w-full overflow-hidden", zoomed ? "cursor-zoom-out" : "cursor-zoom-in")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setOrigin(
                    `${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`,
                  );
                  setZoomed((z) => !z);
                }}
              >
                <Image
                  src={item.image.src}
                  alt={alt}
                  fill
                  sizes="100vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-contain transition-transform duration-700 ease-luxe"
                  style={{ transform: zoomed ? "scale(2)" : "scale(1)", transformOrigin: origin }}
                />
                <figcaption className="sr-only">{alt}</figcaption>
              </motion.figure>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate((index! - 1 + items.length) % items.length)}
                  aria-label={t("common.previous")}
                  className={cn(control, "absolute top-1/2 left-3 -translate-y-1/2 sm:left-6")}
                >
                  <ChevronLeft aria-hidden className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((index! + 1) % items.length)}
                  aria-label={t("common.next")}
                  className={cn(control, "absolute top-1/2 right-3 -translate-y-1/2 sm:right-6")}
                >
                  <ChevronRight aria-hidden className="size-5" />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
