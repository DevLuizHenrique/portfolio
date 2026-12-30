import type { SkillGroup } from "@/domain/entities/Skill";
import type { Dictionary } from "@/presentation/i18n";
import SectionHead from "../shared/SectionHead";

interface StackSectionProps {
  readonly t: Dictionary;
  readonly groups: readonly SkillGroup[];
}

export default function StackSection({ t, groups }: StackSectionProps) {
  return (
    <section className="section alt" id="stack" aria-labelledby="stack-title" tabIndex={-1}>
      <div className="shell">
        <SectionHead
          id="stack"
          overline="03 / stack.manifest"
          title={t.stack.title}
          lead={t.stack.lead}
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

        <p className="stack-disclosure">{t.stack.disclosure}</p>
      </div>
    </section>
  );
}
