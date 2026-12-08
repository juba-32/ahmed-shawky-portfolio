import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const highlights = ["legalToCommercial", "fieldSales", "teamLeadership", "distributors", "keyAccounts", "regional", "market"] as const;

export function About() {
  const t = useTranslations("about");

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <SectionHeading id="about-title" title={t("title")} />
          <blockquote className="mt-10 border-s-2 border-gold ps-6">
            <p className="quote font-display text-2xl text-brand sm:text-3xl">{t("quote")}</p>
          </blockquote>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xl text-ink">{t("lead")}</p>
          <p className="mt-5 text-muted">{t("body")}</p>
          <ul className="mt-10 border-t border-line">
            {highlights.map((key) => (
              <li key={key} className="flex items-start gap-4 border-b border-line py-4">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-gold" />
                <span className="font-medium text-ink">{t(`highlights.${key}`)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
