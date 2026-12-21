import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/AnimatedSection";

/** Header for inner pages: warm tinted band with the woven divider. */
export function PageHero({ eyebrow, title, lede, children }: { eyebrow: string; title: string; lede?: string; children?: ReactNode }) {
  return (
    <header className="relative">
      <div className="dots bg-surface-muted pt-36 pb-14 lg:pt-44 lg:pb-20">
        <Container>
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-5 lg:col-span-7">
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="display-xl">{title}</h1>
            </div>
            {(lede || children) && (
              <div className="flex flex-col gap-5 lg:col-span-4 lg:col-start-9 lg:pb-3">
                {lede && <p className="lede">{lede}</p>}
                {children}
              </div>
            )}
          </Reveal>
        </Container>
      </div>
      <div aria-hidden className="pattern-strip" />
    </header>
  );
}
