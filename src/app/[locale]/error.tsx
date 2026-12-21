"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations();
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <Container size="narrow" className="flex min-h-[70vh] flex-col items-center justify-center gap-6 pt-32 pb-24 text-center">
      <h1 className="display-lg">{t("errors.errorTitle")}</h1>
      <p className="lede">{t("errors.errorBody")}</p>
      <Button variant="outline" onClick={reset} className="mt-4">
        {t("common.retry")}
      </Button>
    </Container>
  );
}
