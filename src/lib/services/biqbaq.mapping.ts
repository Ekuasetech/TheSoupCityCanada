/**
 * ─────────────────────────────────────────────────────────────────────────
 *  Biqbaq → site product mapping
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  ⚠️  PROVISIONAL. The real Biqbaq public API response has not been supplied
 *  yet. This is the ONLY file that needs to change once it is: replace
 *  `rawProductSchema` / `extractList` with the actual structure and adjust
 *  `toProduct`.
 *
 *  Rules (do not relax):
 *   • Never fabricate a field. Missing data stays `undefined`.
 *   • The product URL must be the exact URL returned by Biqbaq, and must pass
 *     HTTPS + host-allowlist validation, or the product cannot be purchased.
 *   • Products without an id or title are dropped.
 */
import { z } from "zod";
import { slugify, toPlainText } from "@/lib/utils/format";
import { toTrustedHttpsUrl } from "@/lib/utils/safe-url";
import type { Product, ProductAvailability, ProductImage } from "./biqbaq.types";

/**
 * Currency assumed when Biqbaq returns a numeric price with no currency code.
 * TODO(biqbaq): confirm with the real API response.
 */
const DEFAULT_CURRENCY = "CAD";

const text = z.string().trim().min(1).max(10_000);
const idLike = z.union([z.string().trim().min(1).max(200), z.number()]);
const priceLike = z.union([z.number(), z.string().trim().max(50)]);
const imageLike = z.union([
  z.string(),
  z.object({ src: z.string().optional(), url: z.string().optional(), alt: z.string().optional() }).loose(),
]);

/**
 * TODO(biqbaq): replace with the real item schema. Every field is optional
 * and unknown keys are ignored, so an unexpected response degrades to
 * "fewer fields shown", never to invented data.
 */
const rawProductSchema = z
  .object({
    id: idLike.optional(),
    slug: z.string().optional(),
    title: text.optional(),
    name: text.optional(),
    title_fr: text.optional(),
    name_fr: text.optional(),
    short_description: text.optional(),
    short_description_fr: text.optional(),
    description: text.optional(),
    description_fr: text.optional(),
    price: priceLike.optional(),
    currency: z.string().trim().length(3).optional(),
    images: z.array(imageLike).max(20).optional(),
    image: imageLike.optional(),
    category: z.union([text, z.object({ name: text.optional(), name_fr: text.optional() }).loose()]).optional(),
    category_fr: text.optional(),
    availability: z.string().optional(),
    in_stock: z.boolean().optional(),
    featured: z.boolean().optional(),
    url: z.string().optional(),
    product_url: z.string().optional(),
    permalink: z.string().optional(),
  })
  .loose();

type RawProduct = z.infer<typeof rawProductSchema>;

/** TODO(biqbaq): replace with the real envelope (array vs. `{ data: [] }`, etc.). */
function extractList(raw: unknown): unknown[] {
  if (Array.isArray(raw)) return raw;
  if (raw && typeof raw === "object") {
    for (const key of ["products", "data", "items", "results"]) {
      const value = (raw as Record<string, unknown>)[key];
      if (Array.isArray(value)) return value;
    }
  }
  throw new Error("Unrecognised Biqbaq response envelope");
}

function parsePrice(raw: RawProduct): Product["price"] {
  if (raw.price === undefined) return undefined;
  const amount =
    typeof raw.price === "number"
      ? raw.price
      : Number.parseFloat(raw.price.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(amount) || amount < 0) return undefined;
  return { amount, currency: (raw.currency ?? DEFAULT_CURRENCY).toUpperCase() };
}

function parseAvailability(raw: RawProduct): ProductAvailability | undefined {
  const value = raw.availability?.toLowerCase().replace(/[\s-]+/g, "_");
  switch (value) {
    case "in_stock":
    case "instock":
    case "available":
      return "in_stock";
    case "out_of_stock":
    case "outofstock":
    case "sold_out":
    case "unavailable":
      return "out_of_stock";
    case "low_stock":
    case "limited":
      return "low_stock";
    case "preorder":
    case "pre_order":
      return "preorder";
  }
  if (raw.in_stock === true) return "in_stock";
  if (raw.in_stock === false) return "out_of_stock";
  return undefined;
}

export interface MapOptions {
  allowedHosts: string[];
  /** Fixture mode only: permit site-relative image paths such as /images/x.jpg. */
  allowLocalImages?: boolean;
}

function parseImages(raw: RawProduct, opts: MapOptions): ProductImage[] {
  const candidates = [...(raw.images ?? []), ...(raw.image ? [raw.image] : [])];
  const result: ProductImage[] = [];
  for (const candidate of candidates) {
    const src = typeof candidate === "string" ? candidate : (candidate.src ?? candidate.url);
    const alt = typeof candidate === "string" ? undefined : candidate.alt;
    const safe =
      opts.allowLocalImages && typeof src === "string" && /^\/[a-z0-9/_.-]+$/i.test(src)
        ? src
        : toTrustedHttpsUrl(src, opts.allowedHosts);
    if (safe && !result.some((i) => i.src === safe)) result.push({ src: safe, alt });
  }
  return result;
}

function toProduct(raw: RawProduct, opts: MapOptions): Product | null {
  const title = raw.title ?? raw.name;
  if (raw.id === undefined || !title) return null;
  const id = String(raw.id);

  const category =
    typeof raw.category === "string" ? raw.category : raw.category?.name;
  const categoryFr =
    raw.category_fr ?? (typeof raw.category === "object" ? raw.category.name_fr : undefined);

  const description = raw.description ? toPlainText(raw.description) : undefined;
  const summary = raw.short_description ? toPlainText(raw.short_description) : undefined;

  return {
    id,
    slug: slugify(raw.slug || `${title}-${id}`) || slugify(id),
    title: toPlainText(title),
    titleFr: raw.title_fr ?? raw.name_fr,
    summary,
    summaryFr: raw.short_description_fr ? toPlainText(raw.short_description_fr) : undefined,
    description,
    descriptionFr: raw.description_fr ? toPlainText(raw.description_fr) : undefined,
    price: parsePrice(raw),
    images: parseImages(raw, opts),
    category: category ? toPlainText(category) : undefined,
    categoryFr: categoryFr ? toPlainText(categoryFr) : undefined,
    availability: parseAvailability(raw),
    featured: raw.featured,
    url: toTrustedHttpsUrl(raw.url ?? raw.product_url ?? raw.permalink, opts.allowedHosts),
  };
}

/** Normalize a raw Biqbaq response into site products. */
export function mapBiqbaqResponse(raw: unknown, opts: MapOptions): Product[] {
  const products: Product[] = [];
  const seenSlugs = new Set<string>();
  for (const item of extractList(raw)) {
    const parsed = rawProductSchema.safeParse(item);
    if (!parsed.success) continue;
    const product = toProduct(parsed.data, opts);
    if (!product) continue;
    // Guarantee unique slugs for routing.
    if (seenSlugs.has(product.slug)) product.slug = `${product.slug}-${slugify(product.id)}`;
    seenSlugs.add(product.slug);
    products.push(product);
  }
  return products;
}
