"use client";

import { m, type Variants } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { personalInfo } from "@/data/personal-info";
import type { Locale } from "@/i18n/routing";
import { formatNumber } from "@/lib/format";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const stats = [
    { id: "years", value: personalInfo.experienceYears },
    { id: "positions", value: personalInfo.leadershipPositions },
    { id: "stages", value: personalInfo.careerStages },
  ] as const;

  return (
    <section id="home" aria-labelledby="hero-title" className="flex min-h-[calc(100svh-4.5rem)] flex-col overflow-x-clip">
      <div className="container-page grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-14">
        <m.div variants={container} initial="hidden" animate="show">
          <m.p data-reveal variants={item} className="badge inline-flex items-center gap-3 border border-line-strong px-3.5 py-2 text-xs font-bold text-gold-ink">
            <span aria-hidden="true" className="size-1.5 bg-gold" />
            {t("hero.badge")}
          </m.p>
          <m.h1 data-reveal variants={item} id="hero-title" className="hero-title mt-7 font-display text-ink">
            {t("hero.title")}
          </m.h1>
          <m.p data-reveal variants={item} className="mt-6 max-w-xl text-lg text-muted">
            {t("hero.intro")}
          </m.p>
          <m.p data-reveal variants={item} className="mt-5 max-w-xl border-s-2 border-gold ps-4 text-sm font-semibold text-brand">
            {t("person.headline")}
          </m.p>
          <m.div data-reveal variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#experience">{t("hero.explore")}</ButtonLink>
            <ButtonLink href="#contact" variant="secondary">{t("hero.contact")}</ButtonLink>
            <ButtonLink href={personalInfo.linkedin} external variant="secondary">
              <LinkedInIcon />
              {t("controls.linkedin")}
              <span className="sr-only">{t("controls.newTab")}</span>
            </ButtonLink>
          </m.div>
        </m.div>

        {/* The portrait is not faded in, so it can paint immediately (LCP). */}
        <figure className="relative mx-auto w-full max-w-[26rem] pb-6 pe-5 lg:me-0">
          <div aria-hidden="true" className="blueprint absolute -inset-x-6 -inset-y-8 -z-10" />
          <div aria-hidden="true" className="absolute start-6 end-0 top-6 bottom-0 border border-gold" />
          <div className="relative overflow-hidden bg-[#121315] shadow-portrait">
            <Image
              src={personalInfo.portrait.src}
              width={personalInfo.portrait.width}
              height={personalInfo.portrait.height}
              alt={t("hero.portraitAlt")}
              priority
              quality={90}
              sizes="(min-width: 1024px) 26rem, (min-width: 480px) 26rem, 92vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="absolute start-0 bottom-0 border-s-4 border-gold bg-surface px-5 py-4 shadow-card">
            <span className="block text-sm font-bold text-ink">{t("person.role")}</span>
            <span className="block text-sm text-muted">{t("person.company")}</span>
          </figcaption>
          {/* Three rising steps: the three career stages. */}
          <svg aria-hidden="true" viewBox="0 0 96 64" className="absolute -top-8 -end-1 h-16 w-24 text-gold rtl:-scale-x-100">
            <path d="M0 62H32V42H62V22H92" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="92" cy="22" r="4" fill="currentColor" />
          </svg>
        </figure>
      </div>

      <div className="border-y border-line bg-surface">
        <div className="container-page py-8">
          <dl className="grid gap-6 sm:grid-cols-3 sm:gap-0">
            {stats.map((stat) => (
              <div key={stat.id} className="flex items-center gap-4 sm:border-s sm:border-line sm:px-8 sm:first:border-0 sm:first:ps-0">
                <dt className="order-2 text-sm font-medium text-muted">{t(`stats.${stat.id}`)}</dt>
                <dd className="order-1 min-w-18 font-display text-5xl text-brand">
                  <bdi dir="ltr">{formatNumber(stat.value, locale)}+</bdi>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-muted">{t("stats.note")}</p>
        </div>
      </div>
    </section>
  );
}
