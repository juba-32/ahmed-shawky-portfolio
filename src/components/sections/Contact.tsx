import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { personalInfo } from "@/data/personal-info";
import { whatsappUrl } from "@/lib/whatsapp";

interface Channel {
  id: "linkedin" | "email" | "phone" | "whatsapp" | "location";
  icon: ReactNode;
  value: string | null;
  href?: string;
}

export function Contact() {
  const t = useTranslations();
  const { email, phone, whatsapp, linkedin } = personalInfo;

  const channels: Channel[] = [
    { id: "linkedin", icon: <LinkedInIcon className="size-5" />, value: "ahmed-shawky-589977171", href: linkedin },
    { id: "email", icon: <Mail aria-hidden="true" className="size-5" />, value: email || null, href: email ? `mailto:${email}` : undefined },
    { id: "phone", icon: <Phone aria-hidden="true" className="size-5" />, value: phone || null, href: phone ? `tel:${phone.replace(/[^+\d]/g, "")}` : undefined },
    ...(whatsapp
      ? [{ id: "whatsapp" as const, icon: <WhatsAppIcon />, value: whatsapp, href: whatsappUrl(whatsapp) }]
      : []),
    { id: "location", icon: <MapPin aria-hidden="true" className="size-5" />, value: t("person.location") },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading id="contact-title" title={t("contact.title")} lead={t("contact.lead")} />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={email ? `mailto:${email}` : linkedin} external={!email}>
              {t("contact.cta")}
              {!email && <span className="sr-only">{t("controls.newTab")}</span>}
            </ButtonLink>
            <ButtonLink href={linkedin} external variant="secondary">
              <LinkedInIcon />
              {t("contact.viewLinkedin")}
              <span className="sr-only">{t("controls.newTab")}</span>
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <address className="not-italic">
            <ul className="border border-line bg-surface shadow-card">
              {channels.map((channel) => (
                <li key={channel.id} className="flex items-center gap-5 border-b border-line p-5 last:border-0 sm:p-6">
                  <span className="grid size-11 shrink-0 place-items-center border border-line-strong text-brand">{channel.icon}</span>
                  <div className="min-w-0">
                    <p className="text-sm text-muted">{t(`contact.${channel.id}`)}</p>
                    {channel.href && channel.value ? (
                      <a
                        href={channel.href}
                        {...((channel.id === "linkedin" || channel.id === "whatsapp") && { target: "_blank", rel: "noopener noreferrer" })}
                        className="block font-semibold break-all text-ink underline-offset-4 hover:text-brand hover:underline"
                      >
                        <bdi dir="ltr">{channel.value}</bdi>
                      </a>
                    ) : (
                      <p className="font-semibold text-ink">{channel.value ?? t("contact.pending")}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </address>
        </Reveal>
      </div>
    </section>
  );
}
