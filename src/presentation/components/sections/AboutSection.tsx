import type { PersonalInfo } from "@/domain/entities/PersonalInfo";
import type { Dictionary } from "@/presentation/i18n";
import RichText from "../shared/RichText";
import SectionHead from "../shared/SectionHead";

interface AboutSectionProps {
  readonly t: Dictionary;
  readonly info: PersonalInfo;
}

export default function AboutSection({ t, info }: AboutSectionProps) {
  return (
    <section className="section" id="sobre" aria-labelledby="sobre-title" tabIndex={-1}>
      <div className="shell">
        <SectionHead
          id="sobre"
          overline="01 / profile.readme"
          title={t.about.title}
          lead={t.about.lead}
          note="// scroll !== quest"
        />

        <div className="proof-grid">
          {info.highlights.map((h) => (
            <article key={h.value} className="proof-card">
              <span className="proof-icon" aria-hidden="true">
                {h.icon}
              </span>
              <div className="proof-num">{h.value}</div>
              <p className="proof-desc">{h.description}</p>
            </article>
          ))}
        </div>

        <div className="about-grid">
          <article className="paper-card">
            <h3>
              {t.about.cardTitle} <span aria-hidden="true">👋</span>
            </h3>
            {info.about.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
            <p className="about-caveat">{info.metricsCaveat}</p>
          </article>

          <div className="terminal-box" role="img" aria-label={t.about.terminalLabel}>
            <div className="terminal-top" aria-hidden="true">
              ● ● ●   terminal — developer@lh-os:~
            </div>
            <div className="terminal-content" aria-hidden="true">
              <div>
                <span className="cmd">$</span> whoami
              </div>
              <div className="value">luiz_henrique</div>
              <div>
                <span className="cmd">$</span> cat expertise.txt
              </div>
              {t.about.terminalSpecialty.map((line) => (
                <div key={line}>{line}</div>
              ))}
              <div className="hint">{t.about.terminalProjects}</div>
              <div>
                <span className="cmd">$</span> cat principles.md
              </div>
              {t.about.terminalPrinciples.map((line) => (
                <div key={line} className="value">
                  {line}
                </div>
              ))}
              <div>
                <span className="cmd">$</span> uptime
              </div>
              <div className="hint">learning continuously...</div>
              <div>
                <span className="cmd">$</span> <span className="caret" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
