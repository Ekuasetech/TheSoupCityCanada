import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { GalleryGrid, GalleryGridStatic } from "@/components/gallery/GalleryGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { galleryItems } from "@/content/gallery";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(resolveLocale(await rootLocale()), "gallery", "/gallery");
}

export default async function GalleryPage() {
  const t = await getTranslations("gallery");
  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} lede={t("hero.lede")} />
      <section aria-label={t("hero.title")} className="py-14 pb-24 lg:py-20 lg:pb-28">
        <Container>
          <Suspense fallback={<GalleryGridStatic items={galleryItems} />}>
            <GalleryGrid items={galleryItems} />
          </Suspense>
        </Container>
      </section>
      <CtaBand variant="order" />
    </>
  );
}
