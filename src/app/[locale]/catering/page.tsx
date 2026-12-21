import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { CateringInquiryForm } from "@/components/forms/CateringInquiryForm";
import { OfferingCard } from "@/components/sections/OfferingCard";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { FramedImage } from "@/components/ui/FramedImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { offerings } from "@/content/catering";
import { images } from "@/content/images";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(resolveLocale(await rootLocale()), "catering", "/catering");
}

const steps = ["request", "confirm", "enjoy"] as const;

export default async function CateringPage() {
  const locale = resolveLocale(await rootLocale());
  const t = await getTranslations("catering");
  const hasPrices = offerings.some((o) => o.priceFrom !== undefined);

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} lede={t("hero.lede")} />

      <section aria-labelledby="offerings-title" className="py-20 lg:py-28">
        <Container>
          <SectionHeading id="offerings-title" title={t("offeringsTitle")} size="md" className="mb-12" />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((offering) => (
              <StaggerItem key={offering.id}>
                <OfferingCard offering={offering} />
              </StaggerItem>
            ))}
          </Stagger>
          {!hasPrices && (
            <p className="mx-auto mt-12 max-w-xl text-center text-sm leading-relaxed text-foreground-muted">{t("pricingNote")}</p>
          )}
        </Container>
      </section>

      <section aria-labelledby="catering-how-title" className="bg-primary py-20 text-primary-foreground lg:py-24">
        <Container>
          <SectionHeading
            id="catering-how-title"
            eyebrow={t("howItWorks.eyebrow")}
            title={t("howItWorks.title")}
            className="mb-12 [&_.eyebrow]:text-saffron dark:[&_.eyebrow]:text-primary-foreground"
          />
          <Stagger as="ol" className="grid gap-5 md:grid-cols-3">
            {steps.map((key, i) => (
              <StaggerItem as="li" key={key} className="flex flex-col gap-3 rounded-3xl bg-white/8 p-7 ring-1 ring-white/12 dark:bg-black/10 dark:ring-black/15">
                <span className="grid size-11 place-items-center rounded-full bg-saffron font-display text-lg font-bold text-[#1e1a16]">
                  {i + 1}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold">{t(`howItWorks.steps.${key}.title`)}</h3>
                <p className="leading-relaxed opacity-80">{t(`howItWorks.steps.${key}.body`)}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section id="catering-request" aria-labelledby="catering-form-title" className="scroll-mt-24 py-20 pb-28 lg:py-28 lg:pb-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 id="catering-form-title" className="display-md mb-10">
              {t("formTitle")}
            </h2>
            <CateringInquiryForm />
          </div>
          <aside className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <Reveal className="sticky top-28 flex flex-col gap-4">
              <FramedImage image={images.trayFriedRice} locale={locale} sizes="28vw" className="aspect-[4/5]" zoomOnHover={false} />
              <FramedImage image={images.friedRiceChicken} locale={locale} sizes="28vw" className="aspect-[4/3]" zoomOnHover={false} />
            </Reveal>
          </aside>
        </Container>
      </section>
    </>
  );
}
