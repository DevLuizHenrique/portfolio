import type { Locale } from "@/domain/entities/Locale";
import { en } from "./en";
import { pt, type Dictionary } from "./pt";

export type { Dictionary };

export const LOCALE_PATHS: Record<Locale, string> = { pt: "/", en: "/en" };

const DICTIONARIES: Record<Locale, Dictionary> = { pt, en };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
