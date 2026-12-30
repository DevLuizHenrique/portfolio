import type { Project } from "@/domain/entities/Project";
import type { Dictionary } from "@/presentation/i18n";
import ExternalLink from "../shared/ExternalLink";
import SectionHead from "../shared/SectionHead";

interface ProjectsSectionProps {
  readonly t: Dictionary;
  readonly projects: readonly Project[];
}

export default function ProjectsSection({ t, projects }: ProjectsSectionProps) {
  return (
    <section className="section" id="projetos" aria-labelledby="projetos-title" tabIndex={-1}>
      <div className="shell">
        <SectionHead
          id="projetos"
          overline="05 / other.work"
          title={t.projects.title}
          lead={t.projects.lead}
          note={`${projects.length} ${t.projects.count} ↘`}
        />

        <div className="projects-grid">
          {projects.map((p) => (
            <article key={p.id} id={`projeto-${p.id}`} className="project" aria-labelledby={`projeto-${p.id}-title`}>
              <div className="project-visual" aria-hidden="true">
                <div className="project-art">
                  <div className="art-toolbar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="art-inner">
                    <span className="art-symbol">{p.glyph}</span>
                    <div className="art-lines">
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-body">
                <div className="project-meta">
                  {p.category} <span>{p.year}</span>
                </div>
                <h3 id={`projeto-${p.id}-title`}>{p.title}</h3>
                <p>{p.description}</p>
                <p className="project-technical">{t.projects.decision} {p.technicalDecision}</p>
                <div className="project-bottom">
                  <span className="pill">{p.stack}</span>
                  {p.statusLabel ? <span className="pill">{p.statusLabel}</span> : null}
                  {p.link ? (
                    <ExternalLink className="view-more" href={p.link.href} newTabLabel={t.newTab}>
                      {p.link.label} <span aria-hidden="true">↗</span>
                    </ExternalLink>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
