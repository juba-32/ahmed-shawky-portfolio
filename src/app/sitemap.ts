import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/personal-info";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `${siteUrl}/${l}`]));
  return routing.locales.map((locale) => ({ url: `${siteUrl}/${locale}`, alternates: { languages } }));
}
