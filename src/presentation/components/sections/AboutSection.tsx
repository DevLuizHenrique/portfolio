import type { PersonalInfo } from "@/domain/entities/PersonalInfo";
import RichText from "../shared/RichText";
import SectionHead from "../shared/SectionHead";

interface AboutSectionProps {
  readonly info: PersonalInfo;
}

export default function AboutSection({ info }: AboutSectionProps) {
  return (
    <section className="section" id="sobre" aria-labelledby="sobre-title" tabIndex={-1}>
      <div className="shell">
        <SectionHead
          id="sobre"
          overline="01 / profile.readme"
          title={
            <>
              Engenharia de software.
              <br />
              Visão ponta a ponta.
            </>
          }
          lead="De componentes e experiência do usuário a serviços e APIs: engenharia orientada ao negócio, manutenção e resultados."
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
              Um pouco sobre mim <span aria-hidden="true">👋</span>
            </h3>
            {info.about.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
            <p className="about-caveat">{info.metricsCaveat}</p>
          </article>

          <div className="terminal-box" role="img" aria-label="Terminal: luiz_henrique, full stack engineering com React, TypeScript, JavaScript, Next.js, NestJS e Go. Princípios: clareza acima de complexidade, resultado acima de buzzwords.">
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
              <div>full stack engineering</div>
              <div>react • typescript • javascript</div>
              <div>next.js • nestjs • golang</div>
              <div>
                <span className="cmd">$</span> cat principles.md
              </div>
              <div className="value">clareza &gt; complexidade</div>
              <div className="value">resultado &gt; buzzwords</div>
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
