import type { Experience } from "@/domain/entities/Experience";
import SectionHead from "../shared/SectionHead";

interface ExperienceSectionProps {
  readonly items: readonly Experience[];
}

export default function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section className="section timeline-section" id="experiencia" aria-labelledby="experiencia-title" tabIndex={-1}>
      <div className="shell">
        <SectionHead
          id="experiencia"
          overline="02 / changelog.career"
          title="Minha trajetória, versão por versão."
          lead="Mais autonomia, decisões técnicas e responsabilidade por sistemas utilizados em produção."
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
                <ul className="career-tags" aria-label="Competências">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <aside className="career-side" aria-label="Evolução técnica">
            <div className="note-top" aria-hidden="true">
              <span>README / carreira</span>
              <span>v2.x</span>
            </div>
            <div className="career-side-content">
              <div className="mono note-glyph" aria-hidden="true">
                ↗
              </div>
              <h3>Evolução técnica</h3>
              <p>
                Minha experiência profissional consolidou a engenharia de interfaces e a compreensão de regras de
                negócio. Em projetos próprios, ampliei a atuação para serviços, APIs e persistência com NestJS e Go.
              </p>
              <a className="inline-action" href="#case">
                Veja isso na prática <span aria-hidden="true">↗</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
