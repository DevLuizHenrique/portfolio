import Link from "next/link";
import type { Locale } from "@/domain/entities/Locale";
import { LOCALE_PATHS } from "@/presentation/i18n";

interface LanguageSwitcherProps {
  readonly locale: Locale;
  readonly label: string;
}

const LANGUAGES = [
  { locale: "pt", lang: "pt-BR", code: "PT", name: "Português" },
  { locale: "en", lang: "en", code: "EN", name: "English" },
] as const;

export default function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  return (
    <nav className="lang-switch" aria-label={label}>
      {LANGUAGES.map((l) => (
        <Link
          key={l.locale}
          href={LOCALE_PATHS[l.locale]}
          lang={l.lang}
          hrefLang={l.lang}
          aria-current={l.locale === locale ? "page" : undefined}
        >
          {l.code}
          <span className="sr-only"> — {l.name}</span>
        </Link>
      ))}
    </nav>
  );
}
