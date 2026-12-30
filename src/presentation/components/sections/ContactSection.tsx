import type { ContactChannel } from "@/domain/entities/PersonalInfo";
import type { Dictionary } from "@/presentation/i18n";
import ExternalLink from "../shared/ExternalLink";
import Lines from "../shared/Lines";
import ContactForm from "./ContactForm";

interface ContactSectionProps {
  readonly t: Dictionary;
  readonly firstName: string;
  readonly email: string;
  readonly channels: readonly ContactChannel[];
  readonly formEnabled: boolean;
}

export default function ContactSection({ t, firstName, email, channels, formEnabled }: ContactSectionProps) {
  return (
    <section className="contact-section" id="contato" aria-labelledby="contato-title" tabIndex={-1}>
      <div className="shell contact-grid">
        <div>
          <span className="overline">06 / contact.init</span>
          <h2 id="contato-title">
            <Lines text={t.contact.title} />
            <span className="accent">.</span>
          </h2>
          <p>{t.contact.lead}</p>
          <ul className="contact-links">
            {channels.map((c) => (
              <li key={c.kind}>
                {c.external ? (
                  <ExternalLink href={c.href} newTabLabel={t.newTab}>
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
            {t.contact.greeting} {firstName} <span aria-hidden="true">👋</span>
          </strong>
          {formEnabled ? (
            <ContactForm t={t.form} fallbackEmail={email} />
          ) : (
            <>
              <p>{t.contact.note}</p>
              <a href={`mailto:${email}`}>{email} ↗</a>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
