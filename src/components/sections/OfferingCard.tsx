import { useLocale, useTranslations } from "next-intl";
import type { Offering } from "@/content/catering";
import { ButtonLink } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { formatPrice } from "@/lib/utils/format";

export function OfferingCard({ offering }: { offering: Offering }) {
  const t = useTranslations();
  const locale = useLocale();
  const title = t(`catering.offerings.${offering.messageKey}.title`);
  const titleId = `offering-${offering.id}`;
  return (
    <article
      aria-labelledby={titleId}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-2.5 shadow-soft transition-shadow duration-500 hover:shadow-lift"
    >
      {offering.image ? (
        <FramedImage
          image={offering.image}
          locale={locale}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="aspect-[4/3] rounded-2xl"
        />
      ) : (
        <div className="aspect-[4/3]">
          <PlaceholderImage label={t("common.placeholderImage")} />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-4 pt-5">
        <h3 id={titleId} className="font-display text-2xl font-semibold">
          {title}
        </h3>
        <p className="leading-relaxed text-foreground-muted">{t(`catering.offerings.${offering.messageKey}.description`)}</p>
        {offering.priceFrom !== undefined && (
          <p className="font-bold text-pepper">{t("common.from", { price: formatPrice(offering.priceFrom, "CAD", locale) })}</p>
        )}
        <div className="mt-auto pt-3">
          <ButtonLink
            href={{ pathname: "/catering", query: { type: offering.id }, hash: "catering-request" }}
            variant="text"
            aria-label={`${t("catering.requestThis")} — ${title}`}
          >
            {t("catering.requestThis")}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
