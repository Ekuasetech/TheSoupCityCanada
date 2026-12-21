import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default async function NotFound() {
  const t = await getTranslations();
  return (
    <Container size="narrow" className="flex min-h-[70vh] flex-col items-center justify-center gap-6 pt-32 pb-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display-lg">{t("errors.notFoundTitle")}</h1>
      <p className="lede">{t("errors.notFoundBody")}</p>
      <ButtonLink href="/" variant="outline" className="mt-4">
        {t("common.backHome")}
      </ButtonLink>
    </Container>
  );
}
