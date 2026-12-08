"use client";

import { useTranslations } from "next-intl";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("states");
  return (
    <div role="alert" className="container-page grid min-h-[70svh] place-content-center justify-items-center text-center">
      <h1 className="font-display text-4xl text-ink">{t("errorTitle")}</h1>
      <p className="mt-4 max-w-md text-muted">{t("errorText")}</p>
      <button type="button" onClick={reset} className="mt-8 min-h-12 bg-action px-6 text-sm font-semibold text-on-action hover:bg-action-hover">
        {t("retry")}
      </button>
    </div>
  );
}
