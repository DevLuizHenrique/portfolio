"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { ContactChannel } from "@/domain/entities/PersonalInfo";
import { OPEN_PALETTE_EVENT } from "@/presentation/lib/palette";
import { SECTIONS, scrollToSection } from "@/presentation/lib/navigation";

interface PaletteItem {
  readonly id: string;
  readonly label: string;
  readonly glyph: string;
  readonly hint: string;
  readonly run: () => void;
}

interface CommandPaletteProps {
  readonly links: readonly ContactChannel[];
}

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("pt-BR");

export default function CommandPalette({ links }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const listId = useId();

  const items: PaletteItem[] = [
    ...SECTIONS.map((s) => ({
      id: `section-${s.id}`,
      label: s.paletteLabel,
      glyph: s.glyph,
      hint: "seção",
      run: () => scrollToSection(s.id),
    })),
    ...links
      .filter((l) => l.external)
      .map((l) => ({
        id: `link-${l.kind}`,
        label: l.label,
        glyph: l.icon,
        hint: "abre em nova aba ↗",
        run: () => window.open(l.href, "_blank", "noopener,noreferrer"),
      })),
    ...links
      .filter((l) => l.kind === "email")
      .map((l) => ({
        id: "copy-email",
        label: `Copiar e-mail (${l.value})`,
        glyph: "⧉",
        hint: "área de transferência",
        run: () => void navigator.clipboard?.writeText(l.value),
      })),
  ];

  const q = normalize(query.trim());
  const hits = items.filter((it) => normalize(it.label).includes(q));
  const active = Math.min(selected, Math.max(hits.length - 1, 0));

  const show = useCallback(() => {
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setSelected(0);
    setOpen(true);
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) previousFocus.current?.focus();
  }, []);

  const run = (item: PaletteItem) => {
    close(false);
    item.run();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, show);
    };
  }, [open, show, close]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (hits.length) setSelected((active + 1) % hits.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (hits.length) setSelected((active - 1 + hits.length) % hits.length);
        break;
      case "Enter":
        e.preventDefault();
        if (hits[active]) run(hits[active]);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "Tab":
        // único elemento focável do diálogo: mantém o foco preso aqui
        e.preventDefault();
        break;
    }
  };

  return (
    <div className="palette" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="palette-panel" role="dialog" aria-modal="true" aria-label="Busca rápida">
        <div className="palette-bar">
          <span aria-hidden="true">⌕</span>
          <input
            ref={inputRef}
            type="text"
            autoComplete="off"
            spellCheck={false}
            placeholder="Ir para uma seção ou link..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            onKeyDown={onInputKey}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={hits[active] ? `${listId}-${hits[active].id}` : undefined}
            aria-label="Buscar no portfólio"
          />
        </div>
        {hits.length ? (
          <ul className="palette-results" id={listId} role="listbox" aria-label="Resultados">
            {hits.map((it, i) => (
              <li
                key={it.id}
                id={`${listId}-${it.id}`}
                role="option"
                aria-selected={i === active}
                className="palette-option"
                onMouseMove={() => i !== active && setSelected(i)}
                onClick={() => run(it)}
              >
                <span className="glyph" aria-hidden="true">
                  {it.glyph}
                </span>
                {it.label}
                <span className="hint">{it.hint}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="palette-empty" role="status" id={listId}>
            Nenhum resultado encontrado.
          </div>
        )}
        <div className="palette-bottom" aria-hidden="true">
          ↑ ↓ navegar • enter abrir • esc fechar
        </div>
      </div>
    </div>
  );
}
