import type { Locale } from "@/i18n/routing";

/** Arabic pages use Eastern Arabic digits, as is customary in Egypt. */
const numberLocale: Record<Locale, string> = { en: "en-US", ar: "ar-EG" };

export const formatNumber = (value: number, locale: Locale) =>
  new Intl.NumberFormat(numberLocale[locale], { useGrouping: false }).format(value);

export const formatPeriod = (start: number, end: number | null, locale: Locale, present: string) =>
  `${formatNumber(start, locale)} – ${end === null ? present : formatNumber(end, locale)}`;
