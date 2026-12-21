import Image from "next/image";
import { BLUR_DATA_URL } from "@/components/ui/FramedImage";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import type { ProductImage as ProductImageType } from "@/lib/services/biqbaq.types";
import { cn } from "@/lib/utils/cn";

export function ProductImage({
  image,
  alt,
  sizes,
  className,
  preload,
  zoom = true,
}: {
  image?: ProductImageType;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  zoom?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-surface-muted", className)}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt || alt}
          fill
          sizes={sizes}
          preload={preload}
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          className={cn(
            "object-cover",
            zoom && "transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.05]",
          )}
        />
      ) : (
        <PlaceholderImage />
      )}
    </div>
  );
}
