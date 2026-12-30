import type { MetadataRoute } from "next";
import { LOCALE_PATHS } from "@/presentation/i18n";
import { siteUrl } from "./_shared/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteUrl).href;
  const languages = { "pt-BR": url(LOCALE_PATHS.pt), en: url(LOCALE_PATHS.en), "x-default": url(LOCALE_PATHS.pt) };

  return [
    ...Object.values(LOCALE_PATHS).map((path) => ({ url: url(path), alternates: { languages } })),
    { url: url("/curriculo.html") },
    { url: url("/resume.html") },
  ];
}
