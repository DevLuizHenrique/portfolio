"use client";

import type { Dictionary } from "@/presentation/i18n";
import { openPalette } from "@/presentation/lib/palette";

interface SearchButtonProps {
  readonly t: Dictionary["search"];
}

export default function SearchButton({ t }: SearchButtonProps) {
  return (
    <button type="button" className="nav-search" onClick={openPalette} aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K">
      <span aria-hidden="true">⌕</span>
      <span className="nav-search-label">{t.label}</span>
      <span className="sr-only">{t.description}</span>
      <span className="kbd" aria-hidden="true">
        Ctrl K
      </span>
    </button>
  );
}
