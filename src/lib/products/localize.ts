import type { Product } from "@/lib/services/biqbaq.types";

export interface LocalizedText {
  text: string;
  /** Set when the text is shown in a language other than the page's. */
  lang?: "en";
}

function pick(locale: string, en: string, fr: string | undefined): LocalizedText {
  if (locale === "fr") return fr ? { text: fr } : { text: en, lang: "en" };
  return { text: en };
}

/**
 * Choose French product fields when Biqbaq provides them; otherwise fall back
 * to English and mark it (`lang="en"`) instead of pretending it is French.
 */
export function localizeProduct(product: Product, locale: string) {
  return {
    title: pick(locale, product.title, product.titleFr),
    summary: product.summary ? pick(locale, product.summary, product.summaryFr) : undefined,
    description: product.description ? pick(locale, product.description, product.descriptionFr) : undefined,
    category: product.category ? pick(locale, product.category, product.categoryFr) : undefined,
  };
}

/** True when any visible product text on a French page is English fallback. */
export function hasEnglishFallback(product: Product, locale: string): boolean {
  if (locale !== "fr") return false;
  const l = localizeProduct(product, locale);
  return [l.title, l.summary, l.description].some((t) => t?.lang === "en");
}
