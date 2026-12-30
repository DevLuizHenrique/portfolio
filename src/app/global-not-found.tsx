import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { LOCALE_PATHS } from "@/presentation/i18n";
import RootDocument from "./_shared/RootDocument";

// not-found.tsx não serve aqui: com um layout raiz por idioma, o Next o aninha em um <html> sem lang
export const metadata: Metadata = { title: "404 — Página não encontrada | LH.OS" };

export const viewport: Viewport = {
  themeColor: "#f6f3eb",
  colorScheme: "light",
};

export default function GlobalNotFound() {
  return (
    <RootDocument locale="pt">
      <main className="shell not-found">
        <span className="overline">404 / not.found</span>
        <h1>
          Página não encontrada<span className="accent">.</span>
        </h1>
        <p className="section-lead">O endereço não existe ou mudou de lugar.</p>
        <p className="section-lead" lang="en">
          This page does not exist or has moved.
        </p>
        <div className="not-found-links">
          <Link className="button primary" href={LOCALE_PATHS.pt}>
            Voltar ao início
          </Link>
          <Link className="button secondary" href={LOCALE_PATHS.en} lang="en" hrefLang="en">
            Go to English version
          </Link>
        </div>
      </main>
    </RootDocument>
  );
}
