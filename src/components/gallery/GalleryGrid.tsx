"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { galleryCategories, type GalleryCategory, type GalleryItem } from "@/content/gallery";
import { BLUR_DATA_URL } from "@/components/ui/FramedImage";
import { cn } from "@/lib/utils/cn";
import { GalleryLightbox } from "./GalleryLightbox";

const EASE = [0.22, 1, 0.36, 1] as const;

function isCategory(value: string | null): value is GalleryCategory {
  return value !== null && (galleryCategories as readonly string[]).includes(value);
}

interface ViewProps {
  items: GalleryItem[];
  category: GalleryCategory | null;
  onCategoryChange: (category: GalleryCategory | null) => void;
  interactive: boolean;
}

function GalleryView({ items, category, onCategoryChange, interactive }: ViewProps) {
  const t = useTranslations("gallery");
  const locale = useLocale();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const visible = category ? items.filter((i) => i.category === category) : items;
  const close = useCallback(() => setLightboxIndex(null), []);

  const chips: { value: GalleryCategory | null; label: string }[] = [
    { value: null, label: t("all") },
    ...galleryCategories.map((c) => ({ value: c, label: t(`categories.${c}`) })),
  ];

  return (
    <div className="flex flex-col gap-12">
      <div role="group" aria-label={t("filterLabel")} className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
          {chips.map((chip) => {
            const active = chip.value === category;
            return (
              <li key={chip.label}>
                <button
                  type="button"
                  disabled={!interactive}
                  aria-pressed={active}
                  onClick={() => onCategoryChange(chip.value)}
                  className={cn(
                    "relative min-h-11 rounded-full border-2 px-5 text-sm font-bold whitespace-nowrap transition-colors duration-300",
                    active
                      ? "border-primary text-primary-foreground"
                      : "border-line-strong text-foreground-muted hover:border-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-chip"
                      aria-hidden
                      className="absolute -inset-0.5 rounded-full bg-primary"
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  )}
                  <span className="relative">{chip.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {visible.length === 0 ? (
        <p role="status" className="rounded-3xl border border-line py-20 text-center font-display text-2xl text-foreground-muted">
          {t("empty")}
        </p>
      ) : (
        <motion.ul layout className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((item, i) => {
              const alt = locale === "fr" ? item.image.alt.fr : item.image.alt.en;
              return (
                <motion.li
                  key={item.id}
                  layout
                  className="break-inside-avoid"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, ease: EASE, delay: Math.min(i, 6) * 0.05 }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    aria-label={t("openImage", { alt })}
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-3xl bg-surface-muted"
                  >
                    <motion.div layoutId={`gallery-${item.id}`}>
                      <Image
                        src={item.image.src}
                        alt=""
                        width={item.image.width}
                        height={item.image.height}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                        className="h-auto w-full transition-transform duration-700 ease-luxe group-hover:scale-[1.04]"
                      />
                    </motion.div>
                    <span className="pointer-events-none absolute bottom-4 left-4 translate-y-2 rounded-full bg-surface/95 px-3.5 py-1.5 text-xs font-bold text-foreground opacity-0 shadow-soft transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      {t(`categories.${item.category}`)}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      )}

      <GalleryLightbox items={visible} index={lightboxIndex} onClose={close} onNavigate={setLightboxIndex} />
    </div>
  );
}

/** Interactive gallery; the selected category lives in the URL (?category=). */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const raw = searchParams.get("category");
  const category = isCategory(raw) ? raw : null;

  function onCategoryChange(next: GalleryCategory | null) {
    router.replace(next ? `${pathname}?category=${next}` : pathname, { scroll: false });
  }

  return <GalleryView items={items} category={category} onCategoryChange={onCategoryChange} interactive />;
}

export function GalleryGridStatic({ items }: { items: GalleryItem[] }) {
  return <GalleryView items={items} category={null} onCategoryChange={() => {}} interactive={false} />;
}
