"use client";

import { useLocale, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";
import type { Locale } from "@/i18n/routing";
import { formatNumber } from "@/lib/format";

export default function NotFound() {
  const t = useTranslations("states");
  const locale = useLocale() as Locale;
  return (
    <div className="container-page grid min-h-[70svh] place-content-center justify-items-center text-center">
      <p className="font-display text-8xl text-gold">{formatNumber(404, locale)}</p>
      <h1 className="mt-4 font-display text-4xl text-ink">{t("notFoundTitle")}</h1>
      <p className="mt-4 max-w-md text-muted">{t("notFoundText")}</p>
      <ButtonLink href={`/${locale}`} className="mt-8">{t("home")}</ButtonLink>
    </div>
  );
}
