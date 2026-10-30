import { SECTIONS } from "@/presentation/lib/navigation";
import SearchButton from "./SearchButton";

export default function Header() {
  return (
    <>
      <div className="topstrip" aria-hidden="true">
        <span className="dot">●</span> SYSTEM STATUS: ONLINE
        <span className="hide-sm">/ LH.OS 1.0 / BUILT WITH ♥ · CLIENT + SERVER</span>
      </div>
      <header className="header">
        <div className="shell nav">
          <a className="logo" href="#inicio" aria-label="LH.OS — voltar ao início">
            <b>LH</b>.OS<small>v4.0</small>
          </a>
          <nav aria-label="Navegação principal" className="navlinks">
            {SECTIONS.filter((s) => s.id !== "inicio").map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.label}
              </a>
            ))}
          </nav>
          <SearchButton />
          <a className="nav-cta" href="#case">
            Ver case principal <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
    </>
  );
}
