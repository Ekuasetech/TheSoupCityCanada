/**
 * The site's internal, normalized product (dish) shape.
 *
 * Every optional field stays `undefined` when Biqbaq does not provide it —
 * the UI hides it rather than inventing a value.
 */
export type ProductAvailability = "in_stock" | "out_of_stock" | "low_stock" | "preorder";

export interface ProductImage {
  src: string;
  alt?: string;
}

export interface Product {
  /** Biqbaq product identifier. */
  id: string;
  /** URL-safe slug used for the site's own detail route. */
  slug: string;
  title: string;
  titleFr?: string;
  /** Short description, plain text. */
  summary?: string;
  summaryFr?: string;
  /** Full description, plain text. */
  description?: string;
  descriptionFr?: string;
  price?: { amount: number; currency: string };
  images: ProductImage[];
  category?: string;
  categoryFr?: string;
  availability?: ProductAvailability;
  featured?: boolean;
  /**
   * Exact canonical Biqbaq product page, validated as HTTPS on a trusted
   * host. `undefined` when the API URL was missing or failed validation —
   * the buy button is then disabled.
   */
  url?: string;
}

export type CatalogueResult =
  | { status: "ok"; products: Product[]; source: "api" | "fixture" }
  | { status: "not_configured" }
  | { status: "error" };
