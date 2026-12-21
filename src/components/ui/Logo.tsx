import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils/cn";

/** Wordmark built from the configured brand name. */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-display leading-none", className)}>
      <span
        aria-hidden
        className={cn(
          "grid place-items-center rounded-full bg-primary font-bold text-primary-foreground",
          size === "lg" ? "size-11 text-base tracking-tight" : "size-9 text-[0.8rem] tracking-tight",
        )}
      >
        {siteConfig.monogram}
      </span>
      <span className="flex flex-col gap-1">
        <span
          className={cn(
            "font-semibold tracking-[-0.02em] whitespace-nowrap",
            size === "lg" ? "text-3xl" : "text-[1.15rem] min-[380px]:text-[1.3rem] sm:text-[1.4rem]",
          )}
        >
          {siteConfig.wordmark.main}
        </span>
        {siteConfig.wordmark.caption && (
          <span
            className={cn(
              "font-sans font-bold tracking-[0.28em] text-primary-ink uppercase",
              size === "lg" ? "text-xs" : "text-[0.6rem]",
            )}
          >
            {siteConfig.wordmark.caption}
          </span>
        )}
      </span>
    </span>
  );
}
