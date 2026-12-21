import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";
import { siteConfig, siteUrl } from "@/content/site";
import { images } from "@/content/images";

type PageKey = "home" | "menu" | "catering" | "gallery" | "about" | "contact";

export function localizedUrl(locale: string, path: string): string {
  const clean = path === "/" ? "" : path;
  return `${siteUrl}/${locale}${clean}`;
}

export function alternates(locale: string, path: string): Metadata["alternates"] {
  return {
    canonical: localizedUrl(locale, path),
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l === "fr" ? "fr-CA" : "en-CA", localizedUrl(l, path)])),
      "x-default": localizedUrl(routing.defaultLocale, path),
    },
  };
}

/** Standard per-page metadata (title, description, hreflang, Open Graph). */
export async function pageMetadata(locale: AppLocale, key: PageKey, path: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = key === "home" ? t("home.title", { brand: siteConfig.name }) : t(`${key}.title`);
  const description = t(`${key}.description`);
  return {
    title: key === "home" ? { absolute: title } : title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: locale === "fr" ? "fr_CA" : "en_CA",
      alternateLocale: locale === "fr" ? ["en_CA"] : ["fr_CA"],
      url: localizedUrl(locale, path),
      title,
      description,
      images: [
        {
          url: images.spread.src,
          width: images.spread.width,
          height: images.spread.height,
          alt: images.spread.alt[locale],
        },
      ],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
