import type { SkillGroup } from "@/domain/entities/Skill";
import SectionHead from "../shared/SectionHead";

interface StackSectionProps {
  readonly groups: readonly SkillGroup[];
}

export default function StackSection({ groups }: StackSectionProps) {
  return (
    <section className="section alt" id="stack" aria-labelledby="stack-title" tabIndex={-1}>
      <div className="shell">
        <SectionHead
          id="stack"
          overline="03 / stack.manifest"
          title="Uma stack. Várias camadas."
          lead="Tecnologias que uso para criar aplicações completas, com transparência sobre especialidades e experiência prática."
        />

        <div className="tech-grid">
          {groups.map((group) => (
            <article key={group.id} className={`tech-card${group.primary ? " primary-tech" : ""}`}>
              <span className="taglabel">{group.label}</span>
              <h3>
                {group.title} <span aria-hidden="true">{group.glyph}</span>
              </h3>
              <p className="tech-explainer">{group.explainer}</p>
              <ul className="tagbox">
                {group.skills.map((skill) => (
                  <li key={skill} className="tech-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="stack-disclosure">
          Foco profissional mais forte em React e TypeScript. NestJS e Go também integram meus projetos e estudos, com
          trajetórias de experiência diferentes.
        </p>
      </div>
    </section>
  );
}
