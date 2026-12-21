"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/ErrorState";
import type { Product } from "@/lib/services/biqbaq.types";
import { applyQuery, categoriesOf, defaultQuery, parseQuery, type CatalogueQuery } from "./catalogue-query";
import { ProductFilters } from "./ProductFilters";
import { ProductGrid } from "./ProductGrid";

interface BrowserProps {
  products: Product[];
  query: CatalogueQuery;
  onChange: (patch: Partial<CatalogueQuery>) => void;
  interactive: boolean;
}

function CatalogueBrowser({ products, query, onChange, interactive }: BrowserProps) {
  const t = useTranslations("menu");
  const locale = useLocale();
  const [search, setSearch] = useState(query.q);
  const timer = useRef<number | undefined>(undefined);

  const categories = useMemo(() => categoriesOf(products, locale), [products, locale]);
  const { category, sort } = query;
  const results = useMemo(
    () => applyQuery(products, { q: search, category, sort }, locale),
    [products, search, category, sort, locale],
  );
  const filtered = Boolean(search || query.category);

  function onSearchChange(value: string) {
    setSearch(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => onChange({ q: value }), 350);
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div className="flex flex-col gap-12">
      <ProductFilters
        query={query}
        search={search}
        categories={categories}
        onSearchChange={onSearchChange}
        onChange={onChange}
        disabled={!interactive}
      />
      <div className="flex items-center justify-between border-b border-line pb-4">
        <p aria-live="polite" className="text-sm font-bold text-foreground-muted">
          {t("resultsCount", { count: results.length })}
        </p>
        {filtered && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              onChange({ q: "", category: "" });
            }}
            className="link-underline text-sm font-bold text-primary-ink"
          >
            {t("clearFilters")}
          </button>
        )}
      </div>
      {results.length > 0 ? (
        <ProductGrid products={results} headingLevel="h2" />
      ) : (
        <EmptyState
          title={t("noResultsTitle")}
          body={t("noResultsBody")}
          action={
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                onChange({ q: "", category: "" });
              }}
            >
              {t("clearFilters")}
            </Button>
          }
        />
      )}
    </div>
  );
}

/** Interactive catalogue. Filters live in the URL so results are shareable. */
export function ProductCatalogue({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const query = parseQuery(new URLSearchParams(searchParams.toString()));

  function onChange(patch: Partial<CatalogueQuery>) {
    const next = { ...query, ...patch };
    const params = new URLSearchParams();
    if (next.q) params.set("q", next.q);
    if (next.category) params.set("category", next.category);
    if (next.sort !== "featured") params.set("sort", next.sort);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return <CatalogueBrowser products={products} query={query} onChange={onChange} interactive />;
}

/** Static first paint (used as the Suspense fallback) so products are in the HTML. */
export function ProductCatalogueStatic({ products }: { products: Product[] }) {
  return <CatalogueBrowser products={products} query={defaultQuery} onChange={() => {}} interactive={false} />;
}
