import { GraduationCap, Lightbulb, MessagesSquare, Scale, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/personal-info";
import type { Locale } from "@/i18n/routing";
import { formatNumber } from "@/lib/format";

const skills = [
  { id: "analytical", icon: Search },
  { id: "negotiation", icon: Scale },
  { id: "communication", icon: MessagesSquare },
  { id: "problemSolving", icon: Lightbulb },
] as const;

export function Education() {
  const t = useTranslations("education");
  const locale = useLocale() as Locale;

  return (
    <section id="education" aria-labelledby="education-title" className="section border-t border-line bg-surface">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="education-title" title={t("title")} />
        </Reveal>
        <Reveal className="mt-12">
          <article className="grid border border-line-strong bg-raised shadow-card lg:grid-cols-[1.2fr_1fr]">
            <div className="p-7 sm:p-12">
              <GraduationCap aria-hidden="true" strokeWidth={1.25} className="size-12 text-gold" />
              <h3 className="mt-8 font-display text-3xl text-ink sm:text-4xl">{t("degree")}</h3>
              <p className="mt-3 text-lg text-muted">{t("faculty")}</p>
              <p className="mt-6 inline-block border-t border-gold pt-3 font-semibold text-brand">
                {t("graduation", { year: formatNumber(personalInfo.graduationYear, locale) })}
              </p>
            </div>
            <div className="border-t border-line p-7 sm:p-12 lg:border-t-0 lg:border-s">
              <h4 className="font-semibold text-ink">{t("skillsTitle")}</h4>
              <ul className="mt-4">
                {skills.map(({ id, icon: Icon }) => (
                  <li key={id} className="flex items-center gap-4 border-b border-line py-4 last:border-0">
                    <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0 text-brand" />
                    <span className="text-muted">{t(`skills.${id}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
