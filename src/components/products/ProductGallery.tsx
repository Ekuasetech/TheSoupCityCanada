"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { ProductImage as ProductImageType } from "@/lib/services/biqbaq.types";
import { cn } from "@/lib/utils/cn";
import { ProductImage } from "./ProductImage";

export function ProductGallery({ images, alt }: { images: ProductImageType[]; alt: string }) {
  const t = useTranslations("menu");
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-surface-muted">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={current?.src ?? "placeholder"}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductImage
              image={current}
              alt={alt}
              preload={active === 0}
              sizes="(min-width: 1024px) 50vw, 92vw"
              className="h-full w-full"
              zoom={false}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      {images.length > 1 && (
        <ul className="grid grid-cols-5 gap-3">
          {images.map((image, i) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={t("imageCount", { current: i + 1, total: images.length })}
                aria-current={i === active ? "true" : undefined}
                className={cn(
                  "relative block aspect-square w-full overflow-hidden rounded-xl transition-opacity duration-300",
                  i === active ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : "opacity-60 hover:opacity-100",
                )}
              >
                <ProductImage image={image} alt="" sizes="120px" className="h-full w-full" zoom={false} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
