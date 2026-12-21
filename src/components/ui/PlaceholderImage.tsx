import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils/cn";

/** Friendly stand-in shown where a photo has not been supplied yet. */
export function PlaceholderImage({ label, className }: { label?: string; className?: string }) {
  return (
    <div
      className={cn(
        "dots relative flex h-full w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl bg-surface-muted text-primary-ink",
        className,
      )}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <span aria-hidden className="grid size-16 place-items-center rounded-full bg-primary font-display text-2xl tracking-tight font-bold text-primary-foreground">
        {siteConfig.monogram}
      </span>
      {label && (
        <span aria-hidden className="px-6 text-center text-xs font-bold tracking-[0.14em] uppercase">
          {label}
        </span>
      )}
    </div>
  );
}
