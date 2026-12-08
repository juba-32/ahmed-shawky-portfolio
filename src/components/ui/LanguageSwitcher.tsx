"use client";

import { useLocale, useTranslations } from "next-intl";
import type { MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/**
 * A full document navigation is intentional: <html lang dir> and fonts are
 * replaced cleanly, and next-themes re-applies the saved theme before paint.
 */
export function LanguageSwitcher() {
  const t = useTranslations("controls");
  const current = useLocale();
  const pathname = usePathname();

  const switchTo = (event: MouseEvent<HTMLAnchorElement>, locale: string, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (locale === current) return;
    document.cookie = `NEXT_LOCALE=${locale};path=/;max-age=31536000;samesite=lax`;
    window.location.assign(href + window.location.hash);
  };

  return (
    <div role="group" aria-label={t("language")} dir="ltr" className="flex rounded-sm border border-line p-0.5">
      {routing.locales.map((locale) => {
        const href = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${locale}`);
        const active = locale === current;
        return (
          <a
            key={locale}
            href={href}
            hrefLang={locale}
            lang={locale}
            data-testid={`lang-${locale}`}
            aria-current={active ? "true" : undefined}
            aria-label={locale === "en" ? "EN, English" : "AR, العربية"}
            onClick={(event) => switchTo(event, locale, href)}
            className={cn(
              "grid h-8 min-w-9 place-items-center rounded-[3px] text-xs font-bold transition-colors",
              active ? "bg-action text-on-action" : "text-muted hover:text-ink",
            )}
          >
            {locale.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
}
