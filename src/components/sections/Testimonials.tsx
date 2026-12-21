import { getLocale, getTranslations } from "next-intl/server";
import { testimonials } from "@/content/testimonials";
import { Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "./TestimonialCard";

/** Renders only when genuine testimonials have been supplied. */
export async function Testimonials() {
  if (testimonials.length === 0) return null;
  const t = await getTranslations("home.testimonials");
  const locale = await getLocale();
  return (
    <section aria-labelledby="testimonials-title" className="py-24 lg:py-32">
      <Container>
        <SectionHeading id="testimonials-title" eyebrow={t("eyebrow")} title={t("title")} align="center" className="mb-16" />
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <StaggerItem key={item.id}>
              <TestimonialCard testimonial={item} locale={locale} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
