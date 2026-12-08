"use client";

import type { Locale } from "@/i18n/routing";
import { formatNumber } from "@/lib/format";

/** Computed in the browser, so a statically built page never shows a stale year. */
export function CurrentYear({ locale }: { locale: Locale }) {
  return <span suppressHydrationWarning>{formatNumber(new Date().getFullYear(), locale)}</span>;
}
