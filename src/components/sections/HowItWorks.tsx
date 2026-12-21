import { getTranslations } from "next-intl/server";
import { Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = ["browse", "order", "enjoy"] as const;

export async function HowItWorks() {
  const t = await getTranslations("home.howItWorks");
  return (
    <section aria-labelledby="how-title" className="bg-primary py-24 text-primary-foreground lg:py-28">
      <Container>
        <SectionHeading
          id="how-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          align="center"
          className="mb-14 [&_.eyebrow]:text-saffron dark:[&_.eyebrow]:text-primary-foreground"
        />
        <Stagger as="ol" className="grid gap-5 md:grid-cols-3">
          {steps.map((key, i) => (
            <StaggerItem
              as="li"
              key={key}
              className="relative flex flex-col gap-3 rounded-3xl bg-white/8 p-8 ring-1 ring-white/12 dark:bg-black/10 dark:ring-black/15"
            >
              <span className="grid size-12 place-items-center rounded-full bg-saffron font-display text-xl font-bold text-[#1e1a16]">
                {i + 1}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold">{t(`steps.${key}.title`)}</h3>
              <p className="leading-relaxed opacity-80">{t(`steps.${key}.body`)}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
