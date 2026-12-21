import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/ui/AnimatedSection";
import { ExternalButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** Renders only once the business's official Instagram profile is configured. */
export async function SocialPreview() {
  const instagram = siteConfig.socials.find((s) => s.platform === "instagram");
  if (!instagram) return null;
  const t = await getTranslations();
  const handle = instagram.handle ?? "Instagram";
  return (
    <section aria-labelledby="social-title" className="border-t border-line py-20">
      <Container>
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <p className="eyebrow">{t("home.social.eyebrow")}</p>
          <h2 id="social-title" className="display-md">
            {t("home.social.title")}
          </h2>
          <ExternalButton href={instagram.url} variant="outline" newTabLabel={t("common.opensInNewTab")}>
            {t("home.social.cta", { handle })}
          </ExternalButton>
        </Reveal>
      </Container>
    </section>
  );
}
