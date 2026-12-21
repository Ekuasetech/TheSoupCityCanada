import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { localizeProduct } from "@/lib/products/localize";
import type { Product } from "@/lib/services/biqbaq.types";
import { formatPrice } from "@/lib/utils/format";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { ProductImage } from "./ProductImage";

/** Dish card. The card opens the dish page; the order link goes straight to Biqbaq. */
export function ProductCard({ product, headingLevel = "h3" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const t = useTranslations();
  const locale = useLocale();
  const l = localizeProduct(product, locale);
  const Heading = headingLevel;
  const detailHref = `/menu/${product.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-soft transition-shadow duration-500 hover:shadow-lift">
      <Link href={detailHref} tabIndex={-1} aria-hidden className="relative block p-2.5 pb-0">
        <ProductImage
          image={product.images[0]}
          alt={l.title.text}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="aspect-[4/3] rounded-2xl"
        />
        {product.availability && (
          <span className="absolute top-5 left-5 rounded-full bg-surface/95 px-3 py-1.5 shadow-soft backdrop-blur-sm">
            <AvailabilityBadge value={product.availability} />
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5 pt-4">
        {l.category && (
          <p className="text-xs font-bold tracking-[0.14em] text-primary-ink uppercase" lang={l.category.lang}>
            {l.category.text}
          </p>
        )}
        <Heading className="font-display text-[1.45rem] leading-tight font-semibold" lang={l.title.lang}>
          <Link href={detailHref} className="link-underline">
            {l.title.text}
          </Link>
        </Heading>
        {l.summary && (
          <p className="line-clamp-2 text-[0.95rem] leading-relaxed text-foreground-muted" lang={l.summary.lang}>
            {l.summary.text}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <p className="font-display text-xl font-semibold tabular-nums">
            {product.price ? formatPrice(product.price.amount, product.price.currency, locale) : null}
          </p>
          {product.url && (
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-saffron-soft px-4 text-sm font-bold text-foreground transition-colors hover:bg-saffron hover:text-[#1e1a16]"
            >
              {t("menu.orderOnBiqbaq")}
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={2} />
              <span className="sr-only">
                {" "}
                — {l.title.text} {t("common.opensInNewTab")}
              </span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
