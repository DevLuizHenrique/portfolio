import type { Metadata } from "next";
import type { Locale } from "@/domain/entities/Locale";
import { createContainer } from "@/infrastructure/di/container";
import { getDictionary, LOCALE_PATHS } from "@/presentation/i18n";

const PRODUCTION_URL = "https://portfolio-luiz-henrique-ferreira.vercel.app";

export function resolveSiteUrl(env: Readonly<Record<string, string | undefined>>): string {
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL;
  // a Vercel expõe só o domínio, sem protocolo
  return env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : PRODUCTION_URL;
}

export const siteUrl = resolveSiteUrl(process.env);

export async function buildMetadata(locale: Locale): Promise<Metadata> {
  const t = getDictionary(locale);
  const info = await createContainer(locale).getPersonalInfo.execute();
  const title = `${info.name} — ${info.headline} | LH.OS`;
  const path = LOCALE_PATHS[locale];

  return {
    metadataBase: new URL(siteUrl),
    title,
    description: `${info.name} — ${t.meta.description}`,
    alternates: {
      canonical: path,
      languages: { "pt-BR": LOCALE_PATHS.pt, en: LOCALE_PATHS.en, "x-default": LOCALE_PATHS.pt },
    },
    openGraph: {
      title,
      description: t.meta.ogDescription,
      url: path,
      siteName: "LH.OS — Luiz Henrique Ferreira",
      locale: t.ogLocale,
      alternateLocale: getDictionary(locale === "pt" ? "en" : "pt").ogLocale,
      type: "website",
    },
    twitter: { card: "summary", title, description: t.meta.ogDescription },
  };
}
