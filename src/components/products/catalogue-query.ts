import { localizeProduct } from "@/lib/products/localize";
import type { Product } from "@/lib/services/biqbaq.types";

export const sortOptions = ["featured", "priceAsc", "priceDesc", "nameAsc"] as const;
export type SortOption = (typeof sortOptions)[number];

export interface CatalogueQuery {
  q: string;
  category: string;
  sort: SortOption;
}

export const defaultQuery: CatalogueQuery = { q: "", category: "", sort: "featured" };

export function parseQuery(params: URLSearchParams): CatalogueQuery {
  const sort = params.get("sort");
  return {
    q: (params.get("q") ?? "").slice(0, 100),
    category: (params.get("category") ?? "").slice(0, 100),
    sort: (sortOptions as readonly string[]).includes(sort ?? "") ? (sort as SortOption) : "featured",
  };
}

export function categoriesOf(products: Product[], locale: string): { value: string; label: string }[] {
  const map = new Map<string, string>();
  for (const p of products) {
    if (!p.category) continue;
    const label = localizeProduct(p, locale).category?.text ?? p.category;
    if (!map.has(p.category)) map.set(p.category, label);
  }
  return [...map.entries()]
    .map(([value, label]) => ({ value, label }))
    .sort((a, b) => a.label.localeCompare(b.label, locale));
}

function normalize(value: string): string {
  return value.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function applyQuery(products: Product[], query: CatalogueQuery, locale: string): Product[] {
  const terms = normalize(query.q).split(/\s+/).filter(Boolean);
  const filtered = products.filter((p) => {
    if (query.category && p.category !== query.category) return false;
    if (terms.length === 0) return true;
    const l = localizeProduct(p, locale);
    const haystack = normalize(
      [p.title, p.titleFr, l.summary?.text, p.category, p.categoryFr].filter(Boolean).join(" "),
    );
    return terms.every((term) => haystack.includes(term));
  });

  const byName = (a: Product, b: Product) =>
    localizeProduct(a, locale).title.text.localeCompare(localizeProduct(b, locale).title.text, locale);
  // Products without a price always sort last.
  const byPrice = (dir: 1 | -1) => (a: Product, b: Product) => {
    if (!a.price && !b.price) return 0;
    if (!a.price) return 1;
    if (!b.price) return -1;
    return (a.price.amount - b.price.amount) * dir;
  };

  const list = [...filtered];
  switch (query.sort) {
    case "priceAsc":
      return list.sort(byPrice(1));
    case "priceDesc":
      return list.sort(byPrice(-1));
    case "nameAsc":
      return list.sort(byName);
    default:
      return list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }
}
