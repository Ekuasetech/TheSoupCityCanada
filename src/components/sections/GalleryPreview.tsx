import { getLocale, getTranslations } from "next-intl/server";
import { galleryItems } from "@/content/gallery";
import { Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FramedImage } from "@/components/ui/FramedImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

const spans = ["sm:col-span-2 sm:row-span-2", "", "", "sm:col-span-2"];

export async function GalleryPreview() {
  const t = await getTranslations();
  const locale = await getLocale();
  const items = galleryItems.filter((i) => i.featured).slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="gallery-preview-title" className="py-24 lg:py-32">
      <Container>
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="gallery-preview-title"
            eyebrow={t("home.gallery.eyebrow")}
            title={t("home.gallery.title")}
            description={t("home.gallery.description")}
          />
          <ButtonLink href="/gallery" variant="outline" className="shrink-0 self-start md:self-auto">
            {t("common.viewGallery")}
          </ButtonLink>
        </div>
        <Stagger className="grid auto-rows-[14rem] gap-4 sm:grid-cols-4 sm:auto-rows-[13rem] lg:auto-rows-[15rem]">
          {items.map((item, i) => (
            <StaggerItem key={item.id} className={cn(spans[i % spans.length])}>
              <Link
                href={{ pathname: "/gallery", query: { category: item.category } }}
                className="group relative block h-full"
              >
                <FramedImage image={item.image} locale={locale} sizes="(min-width: 640px) 50vw, 92vw" className="h-full" />
                <span className="absolute bottom-4 left-4 rounded-full bg-surface/95 px-3.5 py-1.5 text-xs font-bold shadow-soft">
                  {t(`gallery.categories.${item.category}`)}
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
