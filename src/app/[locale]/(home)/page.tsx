import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { personalInfo, siteUrl } from "@/data/personal-info";
import { routing } from "@/i18n/routing";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("person");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: t("name"),
    jobTitle: t("role"),
    worksFor: { "@type": "Organization", name: t("company") },
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}${personalInfo.portrait.src}`,
    sameAs: [personalInfo.linkedin],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <About />
      <Experience />
      <Expertise />
      <Education />
      <Philosophy />
      <Contact />
    </>
  );
}
