"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BLUR_DATA_URL } from "@/components/ui/FramedImage";
import { images, type SiteImage } from "@/content/images";

const EASE = [0.22, 1, 0.36, 1] as const;

function Photo({ image, locale, sizes, preload }: { image: SiteImage; locale: string; sizes: string; preload?: boolean }) {
  return (
    <Image
      src={image.src}
      alt={locale === "fr" ? image.alt.fr : image.alt.en}
      fill
      preload={preload}
      sizes={sizes}
      placeholder="blur"
      blurDataURL={BLUR_DATA_URL}
      className="object-cover"
      style={{ objectPosition: image.focus }}
    />
  );
}

export function HeroSection() {
  const t = useTranslations();
  const locale = useLocale();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mainY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "8%"]);
  const tileY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-22%"]);

  const lines = [t("home.hero.titleLine1"), t("home.hero.titleLine2"), t("home.hero.titleLine3")];

  return (
    <section ref={ref} aria-labelledby="hero-title" className="dots relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div aria-hidden className="absolute -top-40 -right-40 -z-10 size-[38rem] rounded-full bg-saffron-soft blur-3xl" />

      <Container size="wide" className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative z-10 flex flex-col gap-7 lg:col-span-6">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          >
            {t("home.hero.eyebrow")}
          </motion.p>

          <h1 id="hero-title" className="display-xl">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={i === 1 ? "block text-primary-ink italic" : "block"}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, ease: EASE, delay: 0.18 + i * 0.1 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="flex flex-col gap-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
          >
            <p className="lede max-w-lg">{t("home.hero.lede")}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/menu" size="lg">
                {t("common.orderNow")}
              </ButtonLink>
              <ButtonLink href="/catering" variant="outline" size="lg" icon={false}>
                {t("common.planCatering")}
              </ButtonLink>
            </div>
            <p className="text-sm font-semibold text-foreground-muted">{t("common.serviceArea")}</p>
          </motion.div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-[38rem] lg:mr-0">
            {/* Main spread */}
            <motion.div
              className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
              style={{ y: mainY }}
            >
              <Photo image={images.spread} locale={locale} preload sizes="(min-width: 1024px) 38rem, 92vw" />
            </motion.div>

            {/* Overlapping tiles */}
            <motion.div className="relative -mt-14 ml-auto grid w-[80%] grid-cols-2 gap-3 sm:-mt-20 sm:gap-4" style={{ y: tileY }}>
              {[images.jollofPlatter, images.soupBowls].map((image, i) => (
                <motion.div
                  key={image.src}
                  className="relative aspect-square overflow-hidden rounded-[1.75rem] border-[5px] border-background shadow-lift"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.45 + i * 0.15 }}
                >
                  <Photo image={image} locale={locale} sizes="(min-width: 1024px) 15rem, 40vw" />
                </motion.div>
              ))}
            </motion.div>

            {/* Badge */}
            <motion.p
              className="absolute bottom-10 left-0 z-10 max-w-[14rem] rotate-[-5deg] rounded-2xl bg-pepper px-4 py-3 text-sm leading-snug font-bold text-white shadow-lift sm:max-w-[16rem] lg:-left-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}
            >
              {t("home.hero.badge")}
            </motion.p>
          </div>
        </div>
      </Container>
    </section>
  );
}
