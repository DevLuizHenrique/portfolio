"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Dictionary } from "@/presentation/i18n";
import ExternalLink from "../shared/ExternalLink";
import Lines from "../shared/Lines";

export interface OsProjectEntry {
  readonly title: string;
  readonly badge: string;
  readonly href: string;
}

interface OsWindowProps {
  readonly t: Dictionary["os"];
  readonly newTabLabel: string;
  readonly name: string;
  readonly email: string;
  readonly githubHref?: string;
  readonly projects: readonly OsProjectEntry[];
  readonly headlineMetric: string;
}

const APPS = [
  { id: "sobre", file: "about.md", icon: "✎" },
  { id: "stack", file: "skills.json", icon: "⌘" },
  { id: "projetos", file: "projects/", icon: "▣" },
  { id: "contato", file: "contact", icon: "✉" },
] as const;

type AppId = (typeof APPS)[number]["id"];

const fileOf = (id: AppId) => APPS.find((a) => a.id === id)!.file;

export default function OsWindow({ t, newTabLabel, name, email, githubHref, projects, headlineMetric }: OsWindowProps) {
  const [active, setActive] = useState<AppId>("sobre");
  // abas abertas no editor: cada app aberto pela barra lateral entra aqui, como em uma IDE
  const [openTabs, setOpenTabs] = useState<AppId[]>(["sobre"]);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activate = (id: AppId) => {
    setActive(id);
    setOpenTabs((tabs) => (tabs.includes(id) ? tabs : [...tabs, id]));
  };

  const closeTab = (id: AppId) => {
    const remaining = openTabs.filter((t) => t !== id);
    if (!remaining.length) return;
    setOpenTabs(remaining);
    if (active === id) setActive(remaining[remaining.length - 1]);
  };

  // padrão WAI-ARIA de tabs verticais: setas, Home e End movem o foco e ativam
  const onSidebarKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const index = APPS.findIndex((a) => a.id === active);
    const keys: Record<string, number> = {
      ArrowDown: (index + 1) % APPS.length,
      ArrowRight: (index + 1) % APPS.length,
      ArrowUp: (index - 1 + APPS.length) % APPS.length,
      ArrowLeft: (index - 1 + APPS.length) % APPS.length,
      Home: 0,
      End: APPS.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = APPS[keys[e.key]].id;
    activate(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="window os-window" role="group" aria-label={t.window}>
      <div className="window-top">
        <div aria-hidden="true" className="win-dots">
          <i />
          <i />
          <i />
        </div>
        <span className="win-title">workspace / luiz-henrique</span>
        <span className="win-end" aria-hidden="true">
          □ ×
        </span>
      </div>
      <div className="os-body">
        <div className="os-sidebar" role="tablist" aria-label={t.apps} aria-orientation="vertical" onKeyDown={onSidebarKey}>
          {APPS.map((app) => (
            <button
              key={app.id}
              ref={(el) => {
                tabRefs.current[app.id] = el;
              }}
              type="button"
              role="tab"
              id={`os-tab-${app.id}`}
              aria-controls={`os-pane-${app.id}`}
              aria-selected={active === app.id}
              tabIndex={active === app.id ? 0 : -1}
              className="desktop-app"
              onClick={() => activate(app.id)}
            >
              <span className="appicon" aria-hidden="true">
                {app.icon}
              </span>
              {app.file}
            </button>
          ))}
        </div>
        <div className="os-main">
          {/* atalho visual para quem usa mouse; o teclado navega pela barra lateral */}
          <div className="tab-strip" aria-hidden="true">
            {openTabs.map((id) => (
              <div key={id} className={`tab${active === id ? " active" : ""}`}>
                <button type="button" tabIndex={-1} className="tab-open" onClick={() => setActive(id)}>
                  {fileOf(id)}
                </button>
                {openTabs.length > 1 ? (
                  <button type="button" tabIndex={-1} className="tab-close" onClick={() => closeTab(id)}>
                    ×
                  </button>
                ) : null}
              </div>
            ))}
          </div>

          <div className="pane" id="os-pane-sobre" role="tabpanel" aria-labelledby="os-tab-sobre" hidden={active !== "sobre"}>
            <div className="code-line" aria-hidden="true">
              <b>01</b>   <span className="pur">const</span> developer = {"{"}
            </div>
            <div className="code-line" aria-hidden="true">
              <b>02</b>     name: <span className="str">&apos;{name.split(" ").slice(0, 2).join(" ")}&apos;</span>,
            </div>
            <div className="code-line" aria-hidden="true">
              <b>03</b>     role: <span className="str">&apos;{t.role}&apos;</span>,
            </div>
            <div className="code-line" aria-hidden="true">
              <b>04</b>   {"}"}
            </div>
            <h2 className="os-heading">
              <Lines text={t.aboutTitle} />
            </h2>
            <p className="os-copy">{t.aboutCopy}</p>
            <div className="os-statrow">
              <span className="os-chip green">{headlineMetric}</span>
              {t.aboutChips.map((chip) => (
                <span key={chip} className="os-chip">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="pane" id="os-pane-stack" role="tabpanel" aria-labelledby="os-tab-stack" hidden={active !== "stack"}>
            <div className="code-line" aria-hidden="true">
              <b>01</b>   {t.stackComment}
            </div>
            <h2 className="os-heading">{t.stackTitle}</h2>
            <p className="os-copy">{t.stackCopy}</p>
            <div className="os-statrow">
              {t.specialtyChips.map((chip) => (
                <span key={chip} className="os-chip green">
                  {chip}
                </span>
              ))}
              {t.projectChips.map((chip) => (
                <span key={chip} className="os-chip">
                  {chip}
                </span>
              ))}
            </div>
            <p className="pane-link">
              → <a href="#stack">{t.stackLink}</a>
            </p>
          </div>

          <div className="pane" id="os-pane-projetos" role="tabpanel" aria-labelledby="os-tab-projetos" hidden={active !== "projetos"}>
            <div className="code-line" aria-hidden="true">
              <b>01</b>   ls ~/work/projects/
            </div>
            <h2 className="os-heading">{t.projectsTitle}</h2>
            <ul className="project-list-mini">
              {projects.map((p) => (
                <li key={p.title}>
                  <a href={p.href}>
                    <span aria-hidden="true">▣</span> {p.title} <b>{p.badge}</b>
                  </a>
                </li>
              ))}
            </ul>
            <p className="pane-link">
              → <a href="#case">{t.projectsLink}</a>
            </p>
          </div>

          <div className="pane" id="os-pane-contato" role="tabpanel" aria-labelledby="os-tab-contato" hidden={active !== "contato"}>
            <div className="code-line" aria-hidden="true">
              <b>01</b>   ping luiz@workspace
            </div>
            <h2 className="os-heading">{t.contactTitle}</h2>
            <p className="os-copy">{t.contactCopy}</p>
            <div className="os-statrow">
              <a className="os-chip green" href={`mailto:${email}`}>
                ✉ {t.sendEmail} ↗
              </a>
              {githubHref ? (
                <ExternalLink className="os-chip" href={githubHref} newTabLabel={newTabLabel}>
                  ⌘ GitHub ↗
                </ExternalLink>
              ) : null}
            </div>
            <p className="pane-link">
              → <a href="#contato">{t.contactLink}</a>
            </p>
          </div>
        </div>
      </div>
      <div className="os-footer">
        <span>● {APPS.length} {t.appsAvailable}</span>
        <span>
          {t.microinteractions} <strong>{t.enabled}</strong>
        </span>
      </div>
    </div>
  );
}
