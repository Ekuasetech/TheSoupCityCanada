import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "outline" | "light" | "text";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full font-sans text-[0.95rem] font-bold transition-[color,border-color,transform,opacity,box-shadow] duration-300 ease-luxe disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground shadow-soft hover:shadow-lift",
  outline: "border-2 border-line-strong text-foreground hover:border-foreground",
  light: "bg-saffron text-[#1e1a16] hover:shadow-lift dark:bg-[#1a1410] dark:text-saffron",
  text: "rounded-none! px-0! py-0! min-h-0! text-primary-ink",
};

const sweep: Record<Variant, string | null> = {
  primary: "bg-pepper",
  outline: "bg-foreground",
  light: "bg-[#fbf6ee]",
  text: null,
};

const sweepText: Record<Variant, string> = {
  primary: "group-hover:text-white group-focus-visible:text-white",
  outline: "group-hover:text-background group-focus-visible:text-background",
  light: "",
  text: "",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-6 py-3",
  lg: "min-h-14 px-8 py-4 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

function Inner({
  variant,
  children,
  icon,
}: {
  variant: Variant;
  children: ReactNode;
  icon?: "arrow" | "external" | false;
}) {
  const Icon = icon === "external" ? ArrowUpRight : icon === "arrow" ? ArrowRight : null;
  const fill = sweep[variant];
  return (
    <>
      {fill && (
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 origin-left scale-x-0 transition-transform duration-400 ease-luxe group-hover:scale-x-100 group-focus-visible:scale-x-100",
            fill,
          )}
        />
      )}
      <span
        className={cn(
          "relative z-10 inline-flex items-center gap-2.5 transition-colors duration-300 ease-luxe",
          variant === "text" && "link-underline",
          sweepText[variant],
        )}
      >
        {children}
        {Icon && (
          <Icon
            aria-hidden
            className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
            strokeWidth={1.5}
          />
        )}
      </span>
    </>
  );
}

type Common = { variant?: Variant; size?: Size; icon?: "arrow" | "external" | false };

export function ButtonLink({
  variant = "primary",
  size = "md",
  icon = "arrow",
  className,
  children,
  ...props
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

export function ExternalButton({
  variant = "primary",
  size = "md",
  icon = "external",
  className,
  children,
  newTabLabel,
  ...props
}: Common & ComponentProps<"a"> & { newTabLabel: string }) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      <Inner variant={variant} icon={icon}>
        {children}
        <span className="sr-only"> {newTabLabel}</span>
      </Inner>
    </a>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  icon = false,
  className,
  children,
  ...props
}: Common & ComponentProps<"button">) {
  return (
    <button className={buttonClasses(variant, size, className)} {...props}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
