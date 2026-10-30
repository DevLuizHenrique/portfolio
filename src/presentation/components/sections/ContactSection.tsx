import type { ContactChannel } from "@/domain/entities/PersonalInfo";
import ExternalLink from "../shared/ExternalLink";
import ContactForm from "./ContactForm";

interface ContactSectionProps {
  readonly firstName: string;
  readonly email: string;
  readonly channels: readonly ContactChannel[];
  readonly formEnabled: boolean;
}

export default function ContactSection({ firstName, email, channels, formEnabled }: ContactSectionProps) {
  return (
    <section className="contact-section" id="contato" aria-labelledby="contato-title" tabIndex={-1}>
      <div className="shell contact-grid">
        <div>
          <span className="overline">06 / contact.init</span>
          <h2 id="contato-title">
            Tem uma ideia?
            <br />
            Vamos conversar<span className="accent">.</span>
          </h2>
          <p>
            Se você procura alguém que conecte frontend, APIs e arquitetura para transformar problemas em produtos
            úteis, vamos conversar.
          </p>
          <ul className="contact-links">
            {channels.map((c) => (
              <li key={c.kind}>
                {c.external ? (
                  <ExternalLink href={c.href}>
                    <span aria-hidden="true">{c.icon}</span> {c.label} <span aria-hidden="true">↗</span>
                  </ExternalLink>
                ) : (
                  <a href={c.href}>
                    <span aria-hidden="true">{c.icon}</span> {c.label} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <aside className="contact-note" aria-labelledby="contact-note-title">
          <div className="mono" aria-hidden="true">
            ┌─ new_message.txt ─────────┐
          </div>
          <strong id="contact-note-title">
            Oi, sou o {firstName} <span aria-hidden="true">👋</span>
          </strong>
          {formEnabled ? (
            <ContactForm fallbackEmail={email} />
          ) : (
            <>
              <p>
                Gosto de construir produtos completos: da interface à API, com foco na clareza, qualidade e experiência
                de quem usa.
              </p>
              <a href={`mailto:${email}`}>{email} ↗</a>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
