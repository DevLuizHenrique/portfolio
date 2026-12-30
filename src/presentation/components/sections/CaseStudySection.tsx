import type { CaseStudy } from "@/domain/entities/CaseStudy";
import type { Dictionary } from "@/presentation/i18n";
import ExternalLink from "../shared/ExternalLink";
import SectionHead from "../shared/SectionHead";

interface CaseStudySectionProps {
  readonly t: Dictionary;
  readonly study: CaseStudy;
}

export default function CaseStudySection({ t, study }: CaseStudySectionProps) {
  return (
    <section className="section featured-section" id="case" aria-labelledby="case-title" tabIndex={-1}>
      <div className="shell">
        <SectionHead
          id="case"
          overline="04 / featured.case"
          title={t.caseStudy.title}
          lead={t.caseStudy.lead}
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
            <div className="case-illustration" role="img" aria-label={t.caseStudy.illustration}>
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
                  <div className="case-sim-title">{t.caseStudy.simTitle}</div>
                  {t.caseStudy.simRules.map((rule) => (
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
                {t.caseStudy.simFooter}
              </div>
            </div>
          </div>

          <dl className="case-metrics" aria-label={t.caseStudy.results}>
            {study.metrics.map((m) => (
              <div key={m.description}>
                <dt className="case-number-desc">
                  {m.description}
                  {m.badge ? <strong>{m.badge}</strong> : null}
                </dt>
                <dd className="case-number">
                  {m.before ? (
                    <>
                      {m.before} <small aria-label={t.caseStudy.to}>→</small> {m.after}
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
                <span aria-hidden="true">{t.caseStudy.notesHint}</span>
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
            <ul aria-label={t.caseStudy.technologies}>
              {study.tags.map((tag) => (
                <li key={tag} className="pill">
                  {tag}
                </li>
              ))}
            </ul>
            {study.href ? (
              <ExternalLink className="case-link" href={study.href} newTabLabel={t.newTab}>
                {study.linkLabel ?? t.caseStudy.fallbackLink} <span aria-hidden="true">↗</span>
              </ExternalLink>
            ) : null}
          </div>
        </article>

        <p className="metrics-disclaimer">
          <strong>{t.caseStudy.disclaimerLabel}</strong> {study.metricsDisclaimer}
        </p>
      </div>
    </section>
  );
}
