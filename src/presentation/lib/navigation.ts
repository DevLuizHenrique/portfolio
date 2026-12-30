/** Ordem idêntica à da página — usada no header e na busca rápida. Os rótulos ficam no dicionário. */
export const SECTIONS = [
  { id: "inicio", glyph: "⌂" },
  { id: "sobre", glyph: "✎" },
  { id: "experiencia", glyph: "◷" },
  { id: "stack", glyph: "⌘" },
  { id: "case", glyph: "✚" },
  { id: "projetos", glyph: "▣" },
  { id: "contato", glyph: "✉" },
] as const;

export function scrollToSection(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const target = document.getElementById(id);
  if (!target) return;

  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  history.replaceState(null, "", `#${id}`);
  target.focus({ preventScroll: true });
}
