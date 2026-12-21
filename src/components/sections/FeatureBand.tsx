import { getLocale } from "next-intl/server";
import { Reveal } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FramedImage } from "@/components/ui/FramedImage";
import type { SiteImage } from "@/content/images";
import { cn } from "@/lib/utils/cn";

interface FeatureBandProps {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  images: [SiteImage, SiteImage];
  reverse?: boolean;
}

/** Editorial image + copy band used for soups and party trays. */
export async function FeatureBand({ id, eyebrow, title, body, cta, images, reverse }: FeatureBandProps) {
  const locale = await getLocale();
  return (
    <section aria-labelledby={id} className="py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className={cn("relative grid grid-cols-5 gap-4 lg:col-span-7", reverse && "lg:order-last")}>
          <FramedImage image={images[0]} locale={locale} sizes="(min-width: 1024px) 34vw, 60vw" className="col-span-3 aspect-[4/5]" />
          <FramedImage
            image={images[1]}
            locale={locale}
            sizes="(min-width: 1024px) 22vw, 40vw"
            className="col-span-2 mt-16 aspect-[3/4]"
          />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-6 lg:col-span-5">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={id} className="display-lg">
            {title}
          </h2>
          <p className="lede">{body}</p>
          <div className="pt-2">
            <ButtonLink href={cta.href} variant="outline">
              {cta.label}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
