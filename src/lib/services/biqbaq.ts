import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { getAllowedHosts } from "@/lib/utils/safe-url";
import { mapBiqbaqResponse } from "./biqbaq.mapping";
import type { CatalogueResult, Product } from "./biqbaq.types";

export type { CatalogueResult, Product } from "./biqbaq.types";

export const BIQBAQ_CACHE_TAG = "biqbaq-products";
const REQUEST_TIMEOUT_MS = 8_000;
const MAX_RESPONSE_BYTES = 5 * 1024 * 1024;

function revalidateSeconds(): number {
  const value = Number.parseInt(process.env.BIQBAQ_REVALIDATE_SECONDS ?? "", 10);
  return Number.isFinite(value) && value >= 60 ? value : 600;
}

function isFixtureMode(): boolean {
  return process.env.NODE_ENV !== "production" && process.env.BIQBAQ_USE_FIXTURE === "true";
}

async function fetchFromApi(endpoint: string): Promise<Product[]> {
  const url = new URL(endpoint);
  if (url.protocol !== "https:" && process.env.NODE_ENV === "production") {
    throw new Error("BIQBAQ_PRODUCTS_API_URL must use HTTPS");
  }

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`Biqbaq API responded with ${response.status}`);
  }
  const length = Number(response.headers.get("content-length") ?? 0);
  if (length > MAX_RESPONSE_BYTES) throw new Error("Biqbaq response too large");

  const body: unknown = await response.json();
  return mapBiqbaqResponse(body, { allowedHosts: getAllowedHosts() });
}

async function loadFixture(): Promise<Product[]> {
  const fixture = (await import("./__fixtures__/products.sample.json")).default;
  return mapBiqbaqResponse(fixture, {
    allowedHosts: [...getAllowedHosts(), "biqbaq.example"],
    allowLocalImages: true,
  });
}

/**
 * Cached catalogue load. Successful results are cached for the configured
 * revalidation window and refreshed in the background. Failures THROW so
 * they are never cached — the caller converts them into an error state.
 */
async function loadCatalogue(): Promise<CatalogueResult> {
  "use cache";
  const revalidate = revalidateSeconds();
  cacheLife({ stale: 300, revalidate, expire: Math.max(revalidate * 24, 86_400) });
  cacheTag(BIQBAQ_CACHE_TAG);

  if (isFixtureMode()) {
    return { status: "ok", products: await loadFixture(), source: "fixture" };
  }

  const endpoint = process.env.BIQBAQ_PRODUCTS_API_URL?.trim();
  if (!endpoint) return { status: "not_configured" };

  return { status: "ok", products: await fetchFromApi(endpoint), source: "api" };
}

/**
 * Fetch all products from Biqbaq (cached). Never throws.
 *
 * On failure the result is deferred to request time, so a temporary outage
 * during a build is never baked into the static page.
 */
export async function getCatalogue(): Promise<CatalogueResult> {
  try {
    return await loadCatalogue();
  } catch (error) {
    console.error("[biqbaq] Failed to load products:", error);
    await connection();
    return { status: "error" };
  }
}

export async function getProductBySlug(
  slug: string,
): Promise<{ status: CatalogueResult["status"]; product?: Product; source?: "api" | "fixture" }> {
  const catalogue = await getCatalogue();
  if (catalogue.status !== "ok") return { status: catalogue.status };
  return {
    status: "ok",
    product: catalogue.products.find((p) => p.slug === slug),
    source: catalogue.source,
  };
}

/** Featured products first, falling back to the first N products. */
export function pickFeatured(products: Product[], count: number): Product[] {
  const featured = products.filter((p) => p.featured);
  return (featured.length > 0 ? featured : products).slice(0, count);
}
