import type { Dictionary } from "@/presentation/i18n";

interface FooterProps {
  readonly t: Dictionary["footer"];
  readonly name: string;
}

export default function Footer({ t, name }: FooterProps) {
  return (
    <footer className="footer">
      <div className="shell footinner">
        <span>
          © {new Date().getFullYear()} {name} · Built with curiosity
        </span>
        <span>
          LH.OS / PORTFOLIO.EXE / <a href="#inicio">{t.top}</a>
        </span>
      </div>
    </footer>
  );
}
