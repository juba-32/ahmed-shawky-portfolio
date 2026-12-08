import { ArrowUp } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { personalInfo } from "@/data/personal-info";
import type { Locale } from "@/i18n/routing";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-2xl text-ink">{t("person.name")}</p>
          <p className="mt-1 text-sm text-muted">{t("person.role")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="control gap-2 px-4 text-sm font-semibold">
            <LinkedInIcon />
            {t("controls.linkedin")}
            <span className="sr-only">{t("controls.newTab")}</span>
          </a>
          <a href="#home" className="control gap-2 px-4 text-sm font-semibold">
            <ArrowUp aria-hidden="true" className="size-4" />
            {t("footer.backToTop")}
          </a>
        </div>
      </div>
      <p className="container-page border-t border-line pt-6 pb-24 text-sm text-muted">
        © <CurrentYear locale={locale} /> {t("person.name")}. {t("footer.rights")}
      </p>
    </footer>
  );
}
