import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { SampleDataBanner } from "@/components/products/CatalogueStatus";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FramedImage } from "@/components/ui/FramedImage";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/content/images";
import { getCatalogue, pickFeatured } from "@/lib/services/biqbaq";

async function FeaturedDishList({ locale }: { locale: string }) {
  const t = await getTranslations();
  const catalogue = await getCatalogue();
  if (catalogue.status === "ok" && catalogue.products.length > 0) {
    return (
      <>
        {catalogue.source === "fixture" && <SampleDataBanner />}
        <ProductGrid products={pickFeatured(catalogue.products, 3)} />
      </>
    );
  }
  // Quiet fallback while online ordering is not connected yet.
  return (
    <div className="grid items-center gap-8 rounded-3xl border border-line bg-surface p-5 shadow-soft sm:p-8 md:grid-cols-2">
      <FramedImage image={images.pepperedMeat} locale={locale} sizes="(min-width: 768px) 40vw, 92vw" className="aspect-[4/3]" />
      <div className="flex flex-col gap-4">
        <p className="eyebrow">{t("common.comingSoon")}</p>
        <p className="font-display text-3xl font-semibold">{t("menu.emptyTitle")}</p>
        <p className="leading-relaxed text-foreground-muted">{t("menu.notConfiguredBody")}</p>
      </div>
    </div>
  );
}

export async function FeaturedDishes({ locale }: { locale: string }) {
  const t = await getTranslations();
  return (
    <section aria-labelledby="dishes-title" className="bg-surface-muted py-24 lg:py-32">
      <Container>
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="dishes-title"
            eyebrow={t("home.dishes.eyebrow")}
            title={t("home.dishes.title")}
            description={t("home.dishes.description")}
          />
          <ButtonLink href="/menu" variant="outline" className="shrink-0 self-start md:self-auto">
            {t("common.browseMenu")}
          </ButtonLink>
        </div>
        <Suspense fallback={<LoadingSkeleton count={3} />}>
          <FeaturedDishList locale={locale} />
        </Suspense>
      </Container>
    </section>
  );
}
