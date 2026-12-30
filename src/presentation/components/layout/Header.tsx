import type { Locale } from "@/domain/entities/Locale";
import type { Dictionary } from "@/presentation/i18n";
import { SECTIONS } from "@/presentation/lib/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import SearchButton from "./SearchButton";

interface HeaderProps {
  readonly t: Dictionary;
  readonly locale: Locale;
}

export default function Header({ t, locale }: HeaderProps) {
  return (
    <>
      <div className="topstrip" aria-hidden="true">
        <span className="dot">●</span> SYSTEM STATUS: ONLINE
        <span className="hide-sm">/ LH.OS 1.0 / BUILT WITH ♥ · CLIENT + SERVER</span>
      </div>
      <header className="header">
        <div className="shell nav">
          <a className="logo" href="#inicio" aria-label={t.header.home}>
            <b>LH</b>.OS<small>v4.0</small>
          </a>
          <nav aria-label={t.header.nav} className="navlinks">
            {SECTIONS.filter((s) => s.id !== "inicio").map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {t.sections[s.id].label}
              </a>
            ))}
          </nav>
          <SearchButton t={t.search} />
          <LanguageSwitcher locale={locale} label={t.header.language} />
          <a className="nav-cta" href="#case">
            {t.header.cta} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
    </>
  );
}
