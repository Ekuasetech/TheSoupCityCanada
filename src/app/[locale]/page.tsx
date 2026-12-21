import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { CtaBand } from "@/components/sections/CtaBand";
import { FeatureBand } from "@/components/sections/FeatureBand";
import { FeaturedDishes } from "@/components/sections/FeaturedDishes";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SocialPreview } from "@/components/sections/SocialPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { images } from "@/content/images";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(resolveLocale(await rootLocale()), "home", "/");
}

export default async function HomePage() {
  const locale = resolveLocale(await rootLocale());
  const t = await getTranslations("home");
  return (
    <>
      <HeroSection />
      <div aria-hidden className="pattern-strip" />
      <BrandIntro />
      <FeaturedDishes locale={locale} />
      <FeatureBand
        id="soups-title"
        eyebrow={t("soups.eyebrow")}
        title={t("soups.title")}
        body={t("soups.body")}
        cta={{ label: t("soups.cta"), href: "/menu" }}
        images={[images.egusiTubs, images.vegetableSoup]}
      />
      <HowItWorks />
      <FeatureBand
        id="trays-title"
        eyebrow={t("trays.eyebrow")}
        title={t("trays.title")}
        body={t("trays.body")}
        cta={{ label: t("trays.cta"), href: "/catering" }}
        images={[images.trayAssorted, images.jollofSpaghetti]}
        reverse
      />
      <GalleryPreview />
      <AboutPreview />
      <Testimonials />
      <SocialPreview />
      <CtaBand />
    </>
  );
}
