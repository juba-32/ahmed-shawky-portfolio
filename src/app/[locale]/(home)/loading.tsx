"use client";

import { useTranslations } from "next-intl";

export default function Loading() {
  const t = useTranslations("states");
  return (
    <div role="status" className="container-page grid min-h-[70svh] place-items-center">
      <div className="text-center">
        <span aria-hidden="true" className="mx-auto block size-10 animate-spin rounded-full border-2 border-line border-t-gold" />
        <p className="mt-4 text-sm text-muted">{t("loading")}</p>
      </div>
    </div>
  );
}
