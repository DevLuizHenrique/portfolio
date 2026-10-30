interface FooterProps {
  readonly name: string;
}

export default function Footer({ name }: FooterProps) {
  return (
    <footer className="footer">
      <div className="shell footinner">
        <span>
          © {new Date().getFullYear()} {name} · Built with curiosity
        </span>
        <span>
          LH.OS / PORTFOLIO.EXE / <a href="#inicio">voltar ao início ↑</a>
        </span>
      </div>
    </footer>
  );
}
