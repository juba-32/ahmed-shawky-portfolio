"use client";

import { AnimatePresence, m } from "framer-motion";
import { Plus } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { companies, positions, stages } from "@/data/experience";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { formatPeriod } from "@/lib/format";
import type { PositionId } from "@/types";

export function Experience() {
  const t = useTranslations("experience");
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState<PositionId[]>([positions[0].id]);

  const toggle = (id: PositionId) =>
    setOpen((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));

  return (
    <section id="experience" aria-labelledby="experience-title" className="section border-y border-line bg-surface">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="experience-title" title={t("title")} lead={t("lead")} />
        </Reveal>

        <Reveal className="mt-14">
          <ol aria-label={t("progression")} className="grid gap-4 sm:grid-cols-3 sm:items-end sm:gap-1">
            {stages.map((stage, index) => (
              <li
                key={stage.id}
                className={cn(
                  "border-t-4 bg-page p-5",
                  index === 0 && "border-line-strong sm:min-h-28",
                  index === 1 && "border-brand sm:min-h-36",
                  index === 2 && "border-gold sm:min-h-44",
                )}
              >
                <p className="text-sm text-muted">{formatPeriod(stage.start, stage.end, locale, t("present"))}</p>
                <p className="mt-1 font-display text-xl text-ink">{t(`stages.${stage.id}`)}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <ol className="mt-16">
          {positions.map((position) => {
            const expanded = open.includes(position.id);
            const company = position.company && position.company !== "unconfirmed" ? companies[position.company] : null;
            const responsibilities = t.raw(`positions.${position.id}.responsibilities`) as string[];
            const buttonId = `role-${position.id}`;
            const panelId = `panel-${position.id}`;

            return (
              <li key={position.id} className="grid md:grid-cols-[11rem_1fr]">
                <p className="pt-7 pe-8 text-sm font-semibold text-muted max-md:hidden">
                  {formatPeriod(position.start, position.end, locale, t("present"))}
                </p>
                <Reveal className="relative border-s border-line-strong ps-6 pb-4 sm:ps-10">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -start-[7px] top-8 size-[13px] rounded-full border-2 border-gold transition-colors",
                      expanded ? "bg-gold" : "bg-surface",
                    )}
                  />
                  <div className={cn("border transition", expanded ? "border-line-strong bg-raised shadow-card" : "border-line hover:border-line-strong")}>
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        onClick={() => toggle(position.id)}
                        className="flex w-full items-center gap-4 p-5 text-start sm:p-6"
                      >
                        {company && <Image src={company.logo} alt="" width={48} height={48} unoptimized className="size-12 shrink-0 max-sm:hidden" />}
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-gold-ink md:hidden">
                            {formatPeriod(position.start, position.end, locale, t("present"))}
                          </span>
                          <span className="block font-display text-xl text-ink sm:text-2xl">{t(`positions.${position.id}.title`)}</span>
                          {position.company && (
                            <span className="mt-1 block text-sm font-normal text-muted">
                              {company ? t(`companies.${company.id}`) : t("companyPending")}
                            </span>
                          )}
                        </span>
                        <Plus aria-hidden="true" className={cn("size-5 shrink-0 text-brand transition-transform duration-300", expanded && "rotate-45")} />
                      </button>
                    </h3>
                    <div id={panelId} role="region" aria-labelledby={buttonId}>
                      <AnimatePresence initial={false}>
                        {expanded && (
                          <m.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="overflow-hidden"
                          >
                            <div className="mx-5 border-t border-line py-5 sm:mx-6">
                              {responsibilities.length > 0 ? (
                                <ul className="grid gap-3">
                                  {responsibilities.map((text) => (
                                    <li key={text} className="flex gap-3 text-muted">
                                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-gold" />
                                      {text}
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <p className="text-muted">{t("detailsPending")}</p>
                              )}
                            </div>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
