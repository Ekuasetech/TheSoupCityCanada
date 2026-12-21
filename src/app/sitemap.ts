import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { localizedUrl } from "@/lib/seo/metadata";
import { getCatalogue } from "@/lib/services/biqbaq";

const staticPaths = ["/", "/menu", "/catering", "/gallery", "/about", "/contact"];

function entry(path: string, priority: number): MetadataRoute.Sitemap[number][] {
  return routing.locales.map((locale) => ({
    url: localizedUrl(locale, path),
    changeFrequency: "weekly",
    priority,
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((l) => [l === "fr" ? "fr-CA" : "en-CA", localizedUrl(l, path)]),
      ),
    },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = staticPaths.flatMap((p) => entry(p, p === "/" ? 1 : 0.8));
  const catalogue = await getCatalogue();
  const products =
    catalogue.status === "ok" && catalogue.source === "api"
      ? catalogue.products.flatMap((p) => entry(`/menu/${p.slug}`, 0.6))
      : [];
  return [...pages, ...products];
}
