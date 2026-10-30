import type { PersonalInfo } from "@/domain/entities/PersonalInfo";
import OsWindow, { type OsProjectEntry } from "../os/OsWindow";
import RobotBit from "../os/RobotBit";

interface HeroSectionProps {
  readonly info: PersonalInfo;
  readonly osProjects: readonly OsProjectEntry[];
  readonly headlineMetric: string;
}

export default function HeroSection({ info, osProjects, headlineMetric }: HeroSectionProps) {
  const github = info.contactChannels.find((c) => c.kind === "github");

  return (
    <section className="hero" id="inicio" aria-labelledby="inicio-title" tabIndex={-1}>
      <div className="shell hero-grid">
        <div>
          {info.available ? (
            <div className="eyebrow">
              <i className="pulse" aria-hidden="true" /> Disponível para oportunidades
            </div>
          ) : null}
          <h1 id="inicio-title">
            Olá, eu sou o <span className="highlight">{info.firstName}.</span>
            <br />
            Da interface
            <br />
            à <span className="accent">API.</span> Do código
            <br />
            ao produto.
          </h1>
          <p className="hero-desc">
            Sou <strong>{info.role}</strong>, com maior profundidade em React e TypeScript. Trabalho com aplicações web,
            integrações e arquitetura; também construo soluções de backend com <strong>NestJS e Go</strong> em projetos.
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
              Ver estudo de caso <span aria-hidden="true">↗</span>
            </a>
            <a className="button secondary" href="#experiencia">
              Minha experiência <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hero-foot">
            <span className="mini">⌘ build: fullstack</span>
            <span className="mini">⌁ {info.location}</span>
            <span aria-hidden="true">Explore no seu ritmo ↓</span>
          </div>
        </div>

        <div className="os-area">
          <span className="deco-star" aria-hidden="true">
            ✳
          </span>
          <OsWindow
            name={info.name}
            role={info.role}
            email={info.email}
            githubHref={github?.href}
            projects={osProjects}
            headlineMetric={headlineMetric}
          />
          <RobotBit />
        </div>
      </div>
    </section>
  );
}
