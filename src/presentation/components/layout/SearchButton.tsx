"use client";

import { openPalette } from "@/presentation/lib/palette";

export default function SearchButton() {
  return (
    <button type="button" className="nav-search" onClick={openPalette} aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K">
      <span aria-hidden="true">⌕</span>
      <span className="nav-search-label">Navegar</span>
      <span className="sr-only">Buscar no portfólio</span>
      <span className="kbd" aria-hidden="true">
        Ctrl K
      </span>
    </button>
  );
}
