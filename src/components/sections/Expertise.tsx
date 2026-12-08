"use client";

import { m } from "framer-motion";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { expertise } from "@/data/expertise";

export function Expertise() {
  const t = useTranslations("expertise");

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="expertise-title" title={t("title")} lead={t("lead")} />
        </Reveal>
        <Reveal className="mt-14">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.map(({ id, icon: Icon }) => (
              <m.li
                key={id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group flex items-center gap-4 border border-line bg-surface p-5 transition-[border-color,box-shadow] hover:border-gold hover:shadow-card sm:min-h-40 sm:flex-col sm:items-start sm:justify-between sm:p-6"
              >
                <Icon aria-hidden="true" strokeWidth={1.5} className="size-7 shrink-0 text-brand transition-colors group-hover:text-gold" />
                <h3 className="font-semibold text-ink">{t(`items.${id}`)}</h3>
              </m.li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
