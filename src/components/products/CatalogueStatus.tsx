import { getTranslations } from "next-intl/server";
import { ErrorState, EmptyState } from "@/components/ui/ErrorState";
import { ButtonLink } from "@/components/ui/Button";
import type { CatalogueResult } from "@/lib/services/biqbaq.types";

/** Error / not-configured / empty states for the catalogue. */
export async function CatalogueStatus({ result, retryHref }: { result: CatalogueResult; retryHref: string }) {
  const t = await getTranslations();
  if (result.status === "error") {
    return (
      <ErrorState
        title={t("menu.errorTitle")}
        body={t("menu.errorBody")}
        action={
          <ButtonLink href={retryHref} variant="outline" icon={false}>
            {t("common.retry")}
          </ButtonLink>
        }
      />
    );
  }
  if (result.status === "not_configured") {
    return <EmptyState title={t("menu.emptyTitle")} body={t("menu.notConfiguredBody")} />;
  }
  return <EmptyState title={t("menu.emptyTitle")} body={t("menu.emptyBody")} />;
}

export async function SampleDataBanner() {
  const t = await getTranslations("menu");
  return (
    <p role="note" className="mb-10 rounded-2xl border border-dashed border-saffron px-5 py-3 text-center text-sm text-primary-ink">
      {t("sampleDataBanner")}
    </p>
  );
}
