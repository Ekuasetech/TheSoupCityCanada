import Image from "next/image";
import type { SiteImage } from "@/content/images";
import { cn } from "@/lib/utils/cn";

/** Warm saffron blur shown while photography loads. */
export const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc4JyBoZWlnaHQ9JzgnPjxyZWN0IHdpZHRoPSc4JyBoZWlnaHQ9JzgnIGZpbGw9JyNlOWM0OGEnLz48L3N2Zz4=";

interface FramedImageProps {
  image: SiteImage;
  locale: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  preload?: boolean;
  /** Zoom subtly when an ancestor with `group` is hovered. */
  zoomOnHover?: boolean;
}

export function FramedImage({
  image,
  locale,
  sizes,
  className,
  imageClassName,
  preload,
  zoomOnHover = true,
}: FramedImageProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-3xl bg-surface-muted", className)}>
      <Image
        src={image.src}
        alt={locale === "fr" ? image.alt.fr : image.alt.en}
        fill
        sizes={sizes}
        preload={preload}
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        style={{ objectPosition: image.focus ?? "50% 50%" }}
        className={cn(
          "object-cover",
          zoomOnHover &&
            "transition-transform duration-700 ease-luxe will-change-transform group-hover:scale-[1.05]",
          imageClassName,
        )}
      />
    </div>
  );
}
