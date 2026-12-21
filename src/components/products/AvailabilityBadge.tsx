import { useTranslations } from "next-intl";
import type { ProductAvailability } from "@/lib/services/biqbaq.types";
import { cn } from "@/lib/utils/cn";

export function AvailabilityBadge({ value, className }: { value?: ProductAvailability; className?: string }) {
  const t = useTranslations("menu.availability");
  if (!value) return null;
  const tone =
    value === "out_of_stock"
      ? "bg-pepper"
      : value === "low_stock" || value === "preorder"
        ? "bg-saffron"
        : "bg-[#2f8a5b]";
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-bold text-foreground", className)}>
      <span aria-hidden className={cn("size-2 rounded-full", tone)} />
      {t(value)}
    </span>
  );
}
