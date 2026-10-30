export interface SectionLink {
  readonly id: string;
  readonly label: string;
  readonly paletteLabel: string;
  readonly glyph: string;
}

/** Ordem idêntica à da página — usada no header e na busca rápida. */
export const SECTIONS: readonly SectionLink[] = [
  { id: "inicio", label: "Início", paletteLabel: "Início", glyph: "⌂" },
  { id: "sobre", label: "Sobre", paletteLabel: "Sobre mim", glyph: "✎" },
  { id: "experiencia", label: "Experiência", paletteLabel: "Experiência profissional", glyph: "◷" },
  { id: "stack", label: "Stack", paletteLabel: "Tecnologias & ferramentas", glyph: "⌘" },
  { id: "case", label: "Estudo de caso", paletteLabel: "Estudo de caso hospitalar", glyph: "✚" },
  { id: "projetos", label: "Projetos", paletteLabel: "Outros projetos", glyph: "▣" },
  { id: "contato", label: "Contato", paletteLabel: "Contato", glyph: "✉" },
];

export function scrollToSection(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const target = document.getElementById(id);
  if (!target) return;

  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  history.replaceState(null, "", `#${id}`);
  target.focus({ preventScroll: true });
}
