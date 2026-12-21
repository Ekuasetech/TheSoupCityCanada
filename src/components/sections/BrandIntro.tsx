import { Flame, HandHeart, Soup } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";

const pillars = [
  { key: "fresh", Icon: Flame },
  { key: "authentic", Icon: Soup },
  { key: "generous", Icon: HandHeart },
] as const;

export async function BrandIntro() {
  const t = await getTranslations("home.intro");
  return (
    <section aria-labelledby="intro-title" className="py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:items-end">
        <Reveal className="flex flex-col gap-6 lg:col-span-6">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 id="intro-title" className="display-lg">
            {t("title")}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <p className="lede">{t("body")}</p>
        </Reveal>
      </Container>
      <Container className="mt-16">
        <Stagger as="ul" className="grid gap-5 sm:grid-cols-3">
          {pillars.map(({ key, Icon }) => (
            <StaggerItem as="li" key={key} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-7 shadow-soft lg:p-9">
              <span className="grid size-12 place-items-center rounded-2xl bg-saffron-soft text-primary-ink">
                <Icon aria-hidden className="size-6" strokeWidth={1.75} />
              </span>
              <h3 className="font-display text-2xl font-semibold">{t(`pillars.${key}.title`)}</h3>
              <p className="leading-relaxed text-foreground-muted">{t(`pillars.${key}.body`)}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
