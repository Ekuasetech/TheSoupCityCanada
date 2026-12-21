import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { CurrentYear } from "./CurrentYear";
import { primaryNav } from "./nav";

export async function SiteFooter() {
  const t = await getTranslations();
  const { contact, socials } = siteConfig;
  const heading = "mb-5 text-xs font-bold tracking-[0.16em] text-primary-ink uppercase font-sans!";

  return (
    <footer className="mt-auto">
      <div aria-hidden className="pattern-strip" />
      <div className="bg-surface-muted">
        <Container size="wide" className="pt-16 pb-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-5">
              <Link href="/" aria-label={t("nav.homeLabel", { brand: siteConfig.name })} className="w-fit">
                <Logo size="lg" />
              </Link>
              <p className="max-w-sm leading-relaxed text-foreground-muted">{t("footer.tagline")}</p>
              <p className="eyebrow">{t("common.serviceArea")}</p>
            </div>

            <nav aria-label={t("footer.explore")} className="lg:col-span-3">
              <h2 className={heading}>{t("footer.explore")}</h2>
              <ul className="flex flex-col gap-3">
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline font-medium text-foreground/85 hover:text-foreground">
                      {t(`nav.${item.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-10 lg:col-span-4">
              <div>
                <h2 className={heading}>{t("footer.connect")}</h2>
                <ul className="flex flex-col gap-3 font-medium">
                  {contact.email && (
                    <li>
                      <a href={`mailto:${contact.email}`} className="link-underline">
                        {contact.email}
                      </a>
                    </li>
                  )}
                  {contact.phone && (
                    <li>
                      <a href={`tel:${contact.phone}`} className="link-underline">
                        {contact.phone}
                      </a>
                    </li>
                  )}
                  {socials.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline capitalize">
                        {s.handle ?? s.platform}
                        <span className="sr-only"> {t("common.opensInNewTab")}</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <Link href="/contact" className="link-underline">
                      {t("nav.contact")}
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className={heading}>{t("footer.serviceArea")}</h2>
                <p className="font-medium">{t("common.ontarioCanada")}</p>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-3 border-t border-line pt-8 text-sm text-foreground-muted md:flex-row md:items-center md:justify-between">
            <p>
              <CurrentYear />
            </p>
            <p className="md:text-right">
              {t("footer.orderNote")} {t("footer.cateringNote")}
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
