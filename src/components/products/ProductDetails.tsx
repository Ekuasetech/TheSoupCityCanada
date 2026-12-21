import { ArrowLeft, ShieldCheck } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ExternalButton, Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { hasEnglishFallback, localizeProduct } from "@/lib/products/localize";
import type { Product } from "@/lib/services/biqbaq.types";
import { formatPrice } from "@/lib/utils/format";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { ProductGallery } from "./ProductGallery";

export async function ProductDetails({ product }: { product: Product }) {
  const t = await getTranslations();
  const locale = await getLocale();
  const l = localizeProduct(product, locale);
  const unavailable = product.availability === "out_of_stock";

  return (
    <article className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <Container>
        <Link
          href="/menu"
          className="mb-10 inline-flex min-h-11 items-center gap-2 rounded-full bg-surface-muted px-4 text-sm font-bold hover:bg-saffron-soft"
        >
          <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} />
          {t("menu.backToMenu")}
        </Link>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ProductGallery images={product.images} alt={l.title.text} />
          </div>

          <div className="flex flex-col gap-7 lg:col-span-5 lg:col-start-8 lg:pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {l.category && (
                <p className="eyebrow" lang={l.category.lang}>
                  {l.category.text}
                </p>
              )}
              <AvailabilityBadge value={product.availability} />
            </div>

            <h1 className="display-lg" lang={l.title.lang}>
              {l.title.text}
            </h1>

            {product.price && (
              <p className="font-display text-3xl font-semibold tabular-nums text-pepper">
                {formatPrice(product.price.amount, product.price.currency, locale)}
              </p>
            )}

            {l.summary && (
              <p className="lede" lang={l.summary.lang}>
                {l.summary.text}
              </p>
            )}

            <div className="flex flex-col gap-3 border-y border-line py-7">
              {product.url ? (
                <ExternalButton
                  href={product.url}
                  size="lg"
                  variant={unavailable ? "outline" : "primary"}
                  newTabLabel={t("common.opensInNewTab")}
                  className="w-full"
                >
                  {unavailable ? t("menu.viewOnBiqbaq") : t("menu.orderOnBiqbaq")}
                </ExternalButton>
              ) : (
                <Button size="lg" variant="outline" disabled className="w-full">
                  {t("menu.orderUnavailable")}
                </Button>
              )}
              <p className="text-xs leading-relaxed text-foreground-muted">{t("menu.redirectNote")}</p>
            </div>

            {l.description && (
              <section aria-labelledby="product-details" className="flex flex-col gap-4">
                <h2 id="product-details" className="text-xs font-bold tracking-[0.14em] text-primary-ink uppercase font-sans!">
                  {t("menu.details")}
                </h2>
                <div className="leading-relaxed whitespace-pre-line text-foreground/85" lang={l.description.lang}>
                  {l.description.text}
                </div>
              </section>
            )}

            {hasEnglishFallback(product, locale) && (
              <p className="text-xs text-foreground-muted italic">{t("menu.englishOnly")}</p>
            )}

            <p className="flex items-start gap-3 text-sm text-foreground-muted">
              <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-saffron" strokeWidth={1.5} />
              {t("menu.orderNote")}
            </p>
          </div>
        </div>
      </Container>
    </article>
  );
}
