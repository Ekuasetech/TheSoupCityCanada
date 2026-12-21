import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { CatalogueStatus, SampleDataBanner } from "@/components/products/CatalogueStatus";
import { ProductCatalogue, ProductCatalogueStatic } from "@/components/products/ProductCatalogue";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/seo/metadata";
import { getCatalogue } from "@/lib/services/biqbaq";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(resolveLocale(await rootLocale()), "menu", "/menu");
}

async function Catalogue() {
  const catalogue = await getCatalogue();
  if (catalogue.status !== "ok" || catalogue.products.length === 0) {
    return <CatalogueStatus result={catalogue} retryHref="/menu" />;
  }
  return (
    <>
      {catalogue.source === "fixture" && <SampleDataBanner />}
      <Suspense fallback={<ProductCatalogueStatic products={catalogue.products} />}>
        <ProductCatalogue products={catalogue.products} />
      </Suspense>
    </>
  );
}

export default async function MenuPage() {
  const t = await getTranslations("menu");
  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} lede={t("hero.lede")}>
        <p className="flex items-start gap-3 text-sm font-medium text-foreground-muted">
          <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-primary-ink" strokeWidth={2} />
          {t("orderNote")}
        </p>
      </PageHero>
      <section aria-label={t("hero.title")} className="py-14 pb-28 lg:py-20 lg:pb-32">
        <Container>
          <Suspense fallback={<LoadingSkeleton count={6} label={t("hero.title")} />}>
            <Catalogue />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
