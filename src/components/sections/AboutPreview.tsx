import { getLocale, getTranslations } from "next-intl/server";
import { images } from "@/content/images";
import { Reveal } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FramedImage } from "@/components/ui/FramedImage";

export async function AboutPreview() {
  const t = await getTranslations();
  const locale = await getLocale();
  return (
    <section aria-labelledby="about-preview-title" className="pb-24 lg:pb-32">
      <Container>
        <div className="grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-saffron-soft p-6 sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-14">
          <Reveal className="lg:col-span-5">
            <FramedImage image={images.moiMoi} locale={locale} sizes="(min-width: 1024px) 36vw, 92vw" className="aspect-[4/3] lg:aspect-square" zoomOnHover={false} />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-6 lg:col-span-7">
            <p className="eyebrow">{t("home.about.eyebrow")}</p>
            <h2 id="about-preview-title" className="display-lg">
              {t("home.about.title")}
            </h2>
            <p className="lede text-foreground/80!">{t("home.about.body")}</p>
            <div className="flex flex-wrap items-center gap-6 pt-1">
              <ButtonLink href="/about">{t("common.readOurStory")}</ButtonLink>
              <ButtonLink href="/menu" variant="text">
                {t("common.browseMenu")}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
