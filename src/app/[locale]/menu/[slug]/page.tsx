import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { CatalogueStatus, SampleDataBanner } from "@/components/products/CatalogueStatus";
import { ProductDetails } from "@/components/products/ProductDetails";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { siteUrl } from "@/content/site";
import { resolveLocale } from "@/i18n/locale";
import { localizeProduct } from "@/lib/products/localize";
import { alternates } from "@/lib/seo/metadata";
import { getCatalogue, getProductBySlug } from "@/lib/services/biqbaq";

/** Placeholder param used when no dishes exist at build time (Cache Components needs ≥1). */
const NO_PRODUCTS = "__no-products";

export async function generateStaticParams() {
  const catalogue = await getCatalogue().catch(() => null);
  if (catalogue?.status === "ok" && catalogue.products.length > 0) {
    return catalogue.products.map((p) => ({ slug: p.slug }));
  }
  return [{ slug: NO_PRODUCTS }];
}

export async function generateMetadata({ params }: PageProps<"/[locale]/menu/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = resolveLocale(await rootLocale());
  const { product } = await getProductBySlug(slug);
  if (!product) return { robots: { index: false } };
  const l = localizeProduct(product, locale);
  const description = l.summary?.text ?? l.description?.text.slice(0, 160);
  return {
    title: l.title.text,
    description,
    alternates: alternates(locale, `/menu/${product.slug}`),
    openGraph: {
      title: l.title.text,
      description,
      images: product.images[0] ? [{ url: product.images[0].src }] : undefined,
    },
  };
}

function availabilitySchema(value?: string) {
  switch (value) {
    case "in_stock":
      return "https://schema.org/InStock";
    case "out_of_stock":
      return "https://schema.org/OutOfStock";
    case "low_stock":
      return "https://schema.org/LimitedAvailability";
    case "preorder":
      return "https://schema.org/PreOrder";
    default:
      return undefined;
  }
}

export default async function DishPage({ params }: PageProps<"/[locale]/menu/[slug]">) {
  const { slug } = await params;
  if (slug === NO_PRODUCTS) notFound();

  const result = await getProductBySlug(slug);
  if (result.status !== "ok") {
    return (
      <Container className="pt-40 pb-32">
        <CatalogueStatus
          result={result.status === "error" ? { status: "error" } : { status: "not_configured" }}
          retryHref={`/menu/${slug}`}
        />
      </Container>
    );
  }
  const { product } = result;
  if (!product) notFound();

  const productLd =
    result.source === "api"
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title,
          ...(product.description || product.summary ? { description: product.description ?? product.summary } : {}),
          ...(product.images.length
            ? { image: product.images.map((i) => (i.src.startsWith("/") ? `${siteUrl}${i.src}` : i.src)) }
            : {}),
          ...(product.category ? { category: product.category } : {}),
          ...(product.price && product.url
            ? {
                offers: {
                  "@type": "Offer",
                  price: product.price.amount.toFixed(2),
                  priceCurrency: product.price.currency,
                  url: product.url,
                  ...(availabilitySchema(product.availability)
                    ? { availability: availabilitySchema(product.availability) }
                    : {}),
                },
              }
            : {}),
        }
      : null;

  return (
    <>
      {result.source === "fixture" && (
        <Container className="relative z-10 -mb-16 pt-28 lg:-mb-24">
          <SampleDataBanner />
        </Container>
      )}
      <ProductDetails product={product} />
      {productLd && <JsonLd data={productLd} />}
    </>
  );
}
