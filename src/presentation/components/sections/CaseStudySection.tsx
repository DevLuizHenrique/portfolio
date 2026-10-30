import type { CaseStudy } from "@/domain/entities/CaseStudy";
import ExternalLink from "../shared/ExternalLink";
import SectionHead from "../shared/SectionHead";

interface CaseStudySectionProps {
  readonly study: CaseStudy;
}

export default function CaseStudySection({ study }: CaseStudySectionProps) {
  return (
    <section className="section featured-section" id="case" aria-labelledby="case-title" tabIndex={-1}>
      <div className="shell">
        <SectionHead
          id="case"
          overline="04 / featured.case"
          title={
            <>
              Um projeto. Problemas reais.
              <br />
              Resultados concretos.
            </>
          }
          lead="Estudo de caso corporativo: decisões de engenharia, integração com APIs e melhoria de processos."
          note="case-study / 001 ↘"
        />

        <article className="featured-card" aria-labelledby="case-study-title">
          <div className="case-top">
            <div className="case-kicker">
              <span className="case-dot" aria-hidden="true" /> {study.kicker}
            </div>
            <span className="case-type" aria-hidden="true">
              FEATURED WORK / 001
            </span>
          </div>

          <div className="case-heading">
            <div>
              <h3 id="case-study-title">
                {study.title}
                <span className="accent">.</span>
              </h3>
              <p>{study.summary}</p>
            </div>
            <div className="case-illustration" role="img" aria-label="Ilustração conceitual de validação de formulários, não é uma captura do sistema real">
              <div className="case-sim-top" aria-hidden="true">
                <span>☷</span>
                <span>aih-validator.ts</span>
                <span>● ● ●</span>
              </div>
              <div className="case-sim-body" aria-hidden="true">
                <div className="case-sim-left">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="case-sim-right">
                  <div className="case-sim-title">Validação de dados</div>
                  {["Campo obrigatório", "Regra de consistência", "Fluxo de edição"].map((rule) => (
                    <div key={rule} className="sim-row">
                      <span />
                      <b>{rule}</b>
                      <em>✓</em>
                    </div>
                  ))}
                  <div className="sim-bar" />
                </div>
              </div>
              <div className="case-sim-footer" aria-hidden="true">
                visualização conceitual · sem dados de pacientes
              </div>
            </div>
          </div>

          <dl className="case-metrics" aria-label="Resultados aproximados">
            {study.metrics.map((m) => (
              <div key={m.description}>
                <dt className="case-number-desc">
                  {m.description}
                  {m.badge ? <strong>{m.badge}</strong> : null}
                </dt>
                <dd className="case-number">
                  {m.before ? (
                    <>
                      {m.before} <small aria-label="para">→</small> {m.after}
                    </>
                  ) : (
                    m.after
                  )}
                  {m.unit ? <> <small>{m.unit}</small></> : null}
                </dd>
              </div>
            ))}
          </dl>

          <div className="case-body">
            <div className="case-narrative">
              {study.chapters.map((c) => (
                <article key={c.index}>
                  <span className="case-index">{c.index}</span>
                  <h4>{c.title}</h4>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>

            <div className="engineering-notes">
              <div className="notes-header">
                <span>▣ engineering-notes/</span>
                <span aria-hidden="true">LER DETALHES ↓</span>
              </div>
              {study.notes.map((n) => (
                <details key={n.title}>
                  <summary>
                    {n.title} <span aria-hidden="true">+</span>
                  </summary>
                  <p>{n.body}</p>
                </details>
              ))}
              <p className="notes-foot">{study.notesFootnote}</p>
            </div>
          </div>

          <div className="case-footer">
            <ul aria-label="Tecnologias do projeto">
              {study.tags.map((t) => (
                <li key={t} className="pill">
                  {t}
                </li>
              ))}
            </ul>
            {study.href ? (
              <ExternalLink className="case-link" href={study.href}>
                {study.linkLabel ?? "Ver projeto"} <span aria-hidden="true">↗</span>
              </ExternalLink>
            ) : null}
          </div>
        </article>

        <p className="metrics-disclaimer">
          <strong>Sobre as métricas:</strong> {study.metricsDisclaimer}
        </p>
      </div>
    </section>
  );
}
