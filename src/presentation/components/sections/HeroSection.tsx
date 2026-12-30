import type { PersonalInfo } from "@/domain/entities/PersonalInfo";
import type { Dictionary } from "@/presentation/i18n";
import OsWindow, { type OsProjectEntry } from "../os/OsWindow";
import RobotBit from "../os/RobotBit";
import RichText from "../shared/RichText";

interface HeroSectionProps {
  readonly t: Dictionary;
  readonly info: PersonalInfo;
  readonly osProjects: readonly OsProjectEntry[];
  readonly headlineMetric: string;
}

export default function HeroSection({ t, info, osProjects, headlineMetric }: HeroSectionProps) {
  const github = info.contactChannels.find((c) => c.kind === "github");

  return (
    <section className="hero" id="inicio" aria-labelledby="inicio-title" tabIndex={-1}>
      <div className="shell hero-grid">
        <div>
          {info.available ? (
            <div className="eyebrow">
              <i className="pulse" aria-hidden="true" /> {t.hero.available}
            </div>
          ) : null}
          <h1 id="inicio-title">
            {t.hero.greeting} <span className="highlight">{info.firstName}.</span>
            <br />
            {t.hero.from}
            <br />
            {t.hero.to} <span className="accent">{t.hero.api}</span> {t.hero.fromCode}
            <br />
            {t.hero.toProduct}
          </h1>
          <p className="hero-desc">
            <RichText text={t.hero.description.replace("{role}", info.role)} />
          </p>
          <div className="fs-rail">
            <span className="fs-rail-label" id="main-stack-label">
              {"// main_stack"}
            </span>
            <ul className="fs-rail-tags" aria-labelledby="main-stack-label">
              {info.mainStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
          <div className="hero-actions">
            <a className="button primary" href="#case">
              {t.hero.primaryAction} <span aria-hidden="true">↗</span>
            </a>
            <a className="button secondary" href="#experiencia">
              {t.hero.secondaryAction} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hero-foot">
            <span className="mini">⌘ build: react + ts</span>
            <span className="mini">⌁ {info.location}</span>
            <span aria-hidden="true">{t.hero.explore}</span>
          </div>
        </div>

        <div className="os-area">
          <span className="deco-star" aria-hidden="true">
            ✳
          </span>
          <OsWindow
            t={t.os}
            newTabLabel={t.newTab}
            name={info.name}
            email={info.email}
            githubHref={github?.href}
            projects={osProjects}
            headlineMetric={headlineMetric}
          />
          <RobotBit t={t.robot} />
        </div>
      </div>
    </section>
  );
}
