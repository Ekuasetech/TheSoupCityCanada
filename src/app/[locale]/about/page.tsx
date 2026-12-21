import type { Metadata } from "next";
import { Flame, HandHeart, Soup } from "lucide-react";
import Image from "next/image";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { BLUR_DATA_URL, FramedImage } from "@/components/ui/FramedImage";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/content/images";
import { siteConfig } from "@/content/site";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(resolveLocale(await rootLocale()), "about", "/about");
}

const values = [
  { key: "fresh", Icon: Flame },
  { key: "authentic", Icon: Soup },
  { key: "generous", Icon: HandHeart },
] as const;
const specialties = ["jollof", "friedRice", "soups", "proteins", "sides", "trays"] as const;

export default async function AboutPage() {
  const locale = resolveLocale(await rootLocale());
  const t = await getTranslations("about");
  const { chef } = siteConfig;

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} lede={t("hero.lede")} />

      {/* Kitchen / chef introduction */}
      <section aria-labelledby="kitchen-title" className="py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              {chef.portrait ? (
                <Image
                  src={chef.portrait}
                  alt={chef.name ?? siteConfig.name}
                  fill
                  sizes="(min-width: 1024px) 36vw, 92vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover"
                />
              ) : (
                <PlaceholderImage label={t("chefPlaceholder")} />
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">{t("intro.eyebrow")}</p>
            <h2 id="kitchen-title" className="display-lg">
              {chef.name ?? t("intro.title")}
            </h2>
            {chef.name && <p className="font-display text-2xl text-primary-ink italic">{t("intro.title")}</p>}
            <p className="lede">{t("intro.body")}</p>
          </Reveal>
        </Container>
      </section>

      {/* Story */}
      <section aria-labelledby="story-title" className="pb-20 lg:pb-28">
        <Container>
          <div className="grid items-center gap-10 rounded-[2.5rem] bg-saffron-soft p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
            <Reveal className="flex flex-col gap-6 lg:col-span-7">
              <p className="eyebrow">{t("story.eyebrow")}</p>
              <h2 id="story-title" className="display-md">
                {t("story.title")}
              </h2>
              <p className="font-display text-[clamp(1.2rem,1.05rem+0.6vw,1.55rem)] leading-relaxed">{t("story.body")}</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <FramedImage image={images.efoRiro} locale={locale} sizes="(min-width: 1024px) 34vw, 92vw" className="aspect-[4/3]" zoomOnHover={false} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="pb-20 lg:pb-28">
        <Container>
          <SectionHeading id="values-title" eyebrow={t("values.eyebrow")} title={t("values.title")} className="mb-12" />
          <Stagger as="ul" className="grid gap-5 md:grid-cols-3">
            {values.map(({ key, Icon }) => (
              <StaggerItem as="li" key={key} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-8 shadow-soft">
                <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="font-display text-2xl font-semibold">{t(`values.items.${key}.title`)}</h3>
                <p className="leading-relaxed text-foreground-muted">{t(`values.items.${key}.body`)}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Specialties + verified experience */}
      <section aria-labelledby="specialties-title" className="pb-24 lg:pb-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="specialties-title" eyebrow={t("specialties.eyebrow")} title={t("specialties.title")} size="md" />
          </div>
          <Stagger as="ul" className="flex flex-wrap gap-3 lg:col-span-7 lg:content-start">
            {specialties.map((key) => (
              <StaggerItem
                as="li"
                key={key}
                className="rounded-full border-2 border-line-strong bg-surface px-5 py-3 font-display text-lg font-semibold"
              >
                {t(`specialties.items.${key}`)}
              </StaggerItem>
            ))}
          </Stagger>

          {chef.qualifications.length > 0 && (
            <>
              <div className="lg:col-span-5">
                <SectionHeading eyebrow={t("qualifications.eyebrow")} title={t("qualifications.title")} size="md" />
              </div>
              <ul className="lg:col-span-7">
                {chef.qualifications.map((q) => (
                  <li
                    key={q.en}
                    lang={locale === "fr" && !q.fr ? "en" : undefined}
                    className="border-b border-line py-4 text-lg first:border-t"
                  >
                    {(locale === "fr" && q.fr) || q.en}
                  </li>
                ))}
              </ul>
            </>
          )}
        </Container>
      </section>

      <CtaBand variant="order" />
    </>
  );
}
