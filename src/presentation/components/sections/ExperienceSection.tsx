import type { Experience } from "@/domain/entities/Experience";
import type { Dictionary } from "@/presentation/i18n";
import SectionHead from "../shared/SectionHead";

interface ExperienceSectionProps {
  readonly t: Dictionary;
  readonly items: readonly Experience[];
}

export default function ExperienceSection({ t, items }: ExperienceSectionProps) {
  return (
    <section className="section timeline-section" id="experiencia" aria-labelledby="experiencia-title" tabIndex={-1}>
      <div className="shell">
        <SectionHead
          id="experiencia"
          overline="02 / changelog.career"
          title={t.experience.title}
          lead={t.experience.lead}
          note="history --professional ↘"
        />

        <div className="career-layout">
          <ol className="career-line">
            {items.map((item) => (
              <li key={item.id} className={`career-item${item.current ? " current" : ""}`}>
                <span aria-hidden="true" className="career-dot" />
                <div className="career-period">
                  {item.period} <span className={`state-tag${item.current ? "" : " muted"}`}>{item.release}</span>
                </div>
                <h3>{item.title}</h3>
                <p className="career-company">{item.company}</p>
                <p>{item.description}</p>
                <ul className="career-tags" aria-label={t.experience.skills}>
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <aside className="career-side" aria-label={t.experience.sideTitle}>
            <div className="note-top" aria-hidden="true">
              <span>{t.experience.sideFile}</span>
              <span>v2.x</span>
            </div>
            <div className="career-side-content">
              <div className="mono note-glyph" aria-hidden="true">
                ↗
              </div>
              <h3>{t.experience.sideTitle}</h3>
              {t.experience.sideBody.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <a className="inline-action" href="#case">
                {t.experience.sideLink} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
