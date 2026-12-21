import { siteConfig, siteUrl } from "@/content/site";

/** Serialize JSON-LD safely (prevents `</script>` injection). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}

/**
 * Food business structured data. Only verified details are included —
 * no street address is published (delivery / catering service area).
 */
export function BusinessJsonLd({ locale }: { locale: string }) {
  const { contact, socials, serviceArea, serviceCities } = siteConfig;
  const data = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "@id": `${siteUrl}/#business`,
    name: siteConfig.name,
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}/images/food/nigerian-spread.jpg`,
    description:
      locale === "fr"
        ? "Cuisine nigériane maison préparée fraîche, au service de l'Ontario, Canada."
        : "Home-style Nigerian food made fresh, serving Ontario, Canada.",
    servesCuisine: "Nigerian",
    hasMenu: `${siteUrl}/${locale}/menu`,
    areaServed: [
      { "@type": "State", name: serviceArea.region, containedInPlace: { "@type": "Country", name: serviceArea.country } },
      ...serviceCities.map((city) => ({ "@type": "City", name: city })),
    ],
    knowsLanguage: ["en", "fr"],
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(socials.length ? { sameAs: socials.map((s) => s.url) } : {}),
  };
  return <JsonLd data={data} />;
}
