import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FramedImage } from "@/components/ui/FramedImage";
import { images } from "@/content/images";

/** Closing call to action: catering (home) or ordering (about). */
export async function CtaBand({ variant = "catering" }: { variant?: "catering" | "order" }) {
  const t = await getTranslations();
  const locale = await getLocale();
  const isOrder = variant === "order";
  return (
    <section aria-labelledby={`cta-${variant}`} className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-primary text-primary-foreground">
        <Container className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-20">
          <Reveal className="flex flex-col gap-6 lg:col-span-7">
            <p className="eyebrow text-saffron! dark:text-primary-foreground!">{t("common.serviceArea")}</p>
            <h2 id={`cta-${variant}`} className="display-lg">
              {isOrder ? t("about.cta.title") : t("home.cta.title")}
            </h2>
            <p className="max-w-xl text-lg leading-relaxed opacity-85">{isOrder ? t("about.cta.body") : t("home.cta.body")}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {isOrder ? (
                <>
                  <ButtonLink href="/menu" variant="light" size="lg">
                    {t("common.orderNow")}
                  </ButtonLink>
                  <ButtonLink href="/catering" variant="light" size="lg" icon={false} className="bg-transparent! text-primary-foreground! ring-2 ring-current">
                    {t("common.planCatering")}
                  </ButtonLink>
                </>
              ) : (
                <ButtonLink href="/catering#catering-request" variant="light" size="lg">
                  {t("common.requestQuote")}
                </ButtonLink>
              )}
            </div>
            {!isOrder && <p className="text-sm opacity-70">{t("common.confirmNote")}</p>}
          </Reveal>
          <Reveal delay={0.1} className="hidden lg:col-span-5 lg:block">
            <FramedImage
              image={isOrder ? images.pepperedMeat : images.trayRiceChicken}
              locale={locale}
              sizes="32vw"
              className="aspect-square rotate-2 shadow-lift"
              zoomOnHover={false}
            />
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
