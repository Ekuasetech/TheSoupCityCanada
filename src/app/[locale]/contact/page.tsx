import type { Metadata } from "next";
import { Mail, MapPin, Phone, AtSign } from "lucide-react";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content/site";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(resolveLocale(await rootLocale()), "contact", "/contact");
}

function InfoRow({ icon: Icon, label, children }: { icon: typeof Mail; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 border-b border-line py-5 first:border-t">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-saffron-soft text-primary-ink">
        <Icon aria-hidden className="size-5" strokeWidth={1.75} />
      </span>
      <div className="flex flex-col gap-1.5">
        <dt className="text-xs font-bold tracking-[0.14em] text-foreground-muted uppercase">{label}</dt>
        <dd className="text-lg font-medium">{children}</dd>
      </div>
    </div>
  );
}

export default async function ContactPage() {
  const t = await getTranslations();
  const { contact, socials } = siteConfig;
  return (
    <>
      <PageHero eyebrow={t("contact.hero.eyebrow")} title={t("contact.hero.title")} lede={t("contact.hero.lede")} />
      <section aria-label={t("contact.hero.title")} className="py-16 pb-28 lg:py-24 lg:pb-32">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <aside aria-labelledby="contact-info-title" className="lg:col-span-4">
            <Reveal className="flex flex-col gap-8">
              <h2 id="contact-info-title" className="font-display text-3xl font-semibold">
                {t("contact.info.title")}
              </h2>
              <dl>
                <InfoRow icon={MapPin} label={t("contact.info.area")}>
                  {t("common.ontarioCanada")}
                </InfoRow>
                {contact.email && (
                  <InfoRow icon={Mail} label={t("contact.info.email")}>
                    <a href={`mailto:${contact.email}`} className="link-underline">
                      {contact.email}
                    </a>
                  </InfoRow>
                )}
                {contact.phone && (
                  <InfoRow icon={Phone} label={t("contact.info.phone")}>
                    <a href={`tel:${contact.phone}`} className="link-underline">
                      {contact.phone}
                    </a>
                  </InfoRow>
                )}
                {socials.length > 0 && (
                  <InfoRow icon={AtSign} label={t("contact.info.social")}>
                    <ul className="flex flex-col gap-1">
                      {socials.map((s) => (
                        <li key={s.url}>
                          <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline capitalize">
                            {s.handle ?? s.platform}
                            <span className="sr-only"> {t("common.opensInNewTab")}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </InfoRow>
                )}
              </dl>
              {!contact.email && !contact.phone && (
                <p className="text-sm leading-relaxed text-foreground-muted">{t("contact.info.formOnly")}</p>
              )}
              <div className="flex flex-col gap-4 rounded-3xl bg-saffron-soft p-7">
                <p className="font-display text-2xl font-semibold">{t("contact.cateringPrompt")}</p>
                <ButtonLink href="/catering#catering-request" variant="text">
                  {t("contact.cateringLink")}
                </ButtonLink>
              </div>
            </Reveal>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
