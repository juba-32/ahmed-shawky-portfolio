import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";

const pillars = ["leadership", "execution", "teamwork", "development"] as const;

export function Philosophy() {
  const t = useTranslations("philosophy");

  return (
    <section aria-labelledby="philosophy-title" className="section bg-feature text-white">
      <div className="container-page">
        <Reveal>
          <h2 id="philosophy-title" className="editorial-title max-w-5xl font-display">
            {t("title")}
          </h2>
          <p className="mt-8 max-w-2xl text-lg text-[#b9c5d6]">{t("statement")}</p>
        </Reveal>
        <Reveal className="mt-16">
          <dl className="grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((id) => (
              <div key={id} className="bg-feature py-7 sm:px-6">
                <dt className="font-display text-2xl text-[#d4b477]">{t(`pillars.${id}.title`)}</dt>
                <dd className="mt-3 text-sm text-[#b9c5d6]">{t(`pillars.${id}.text`)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
