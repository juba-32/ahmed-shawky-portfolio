import { useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { personalInfo } from "@/data/personal-info";
import { whatsappUrl } from "@/lib/whatsapp";

/** Floating shortcut: bottom right in English, bottom left in Arabic. */
export function WhatsAppButton() {
  const t = useTranslations("controls");
  if (!personalInfo.whatsapp) return null;

  return (
    <a
      href={whatsappUrl(personalInfo.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t("whatsapp")} ${t("newTab")}`}
      title={t("whatsapp")}
      data-testid="whatsapp-float"
      className="fixed end-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-[#073b1c] shadow-lg transition-transform hover:scale-105 motion-reduce:transform-none sm:end-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
