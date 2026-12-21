import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { Reveal } from "./AnimatedSection";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  size?: "lg" | "md";
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  size = "lg",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "mx-auto items-center text-center",
        align === "center" ? "max-w-3xl" : "max-w-2xl",
        className,
      )}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading id={id} className={size === "lg" ? "display-lg" : "display-md"}>
        {title}
      </Heading>
      {description && <p className="lede max-w-xl">{description}</p>}
    </Reveal>
  );
}
