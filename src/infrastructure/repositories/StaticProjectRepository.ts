import type { Locale } from "@/domain/entities/Locale";
import type { Project } from "@/domain/entities/Project";
import type { IProjectRepository } from "@/domain/repositories/IProjectRepository";

// o repositório público tem só README, LICENSE e .gitignore: o link aponta para a documentação
const PDV_DOCS_URL = "https://github.com/DevLuizHenrique/PDV-Elekton#readme";

const PROJECTS: Record<Locale, Project[]> = {
  pt: [
    {
      id: "pdv-elektron",
      title: "PDV-Elektron",
      category: "FULL STACK · DESKTOP",
      year: "2026",
      badge: "MVP",
      glyph: "▤",
      description:
        "MVP documentado de PDV desktop: interface Electron/React conectada a API em Go, persistência SQLite e geração de arquivos ESC/POS para testes de impressão. O repositório público contém a documentação, não o código-fonte.",
      technicalDecision: "separar renderer desktop da API e persistência local.",
      stack: "Electron · React · Go",
      link: { label: "Documentação", href: PDV_DOCS_URL },
      statusLabel: "MVP documentado",
    },
    {
      id: "volkar-online",
      title: "Volkar Online",
      category: "FRONTEND · SAAS",
      year: "2025",
      badge: "2025",
      glyph: "▥",
      description:
        "Cliente web de e-commerce SaaS em Next.js, com estratégias SSR/SSG e atenção à experiência responsiva. Código não público.",
      technicalDecision: "combinar renderização de páginas e experiência responsiva.",
      stack: "Next.js · TypeScript",
      statusLabel: "Código privado",
    },
    {
      id: "anotar-pedido",
      title: "Anotar Pedido",
      category: "FRONTEND · LANDING PAGE",
      year: "2025",
      badge: "WIP",
      glyph: "↗",
      description:
        "Landing page em Next.js/TypeScript com automação de entrega via GitHub Actions e análise estática no SonarQube. Em desenvolvimento.",
      technicalDecision: "incorporar qualidade e entrega contínua desde a base.",
      stack: "Next.js · CI/CD",
      statusLabel: "Em desenvolvimento",
    },
  ],
  en: [
    {
      id: "pdv-elektron",
      title: "PDV-Elektron",
      category: "FULL STACK · DESKTOP",
      year: "2026",
      badge: "MVP",
      glyph: "▤",
      description:
        "Documented MVP of a desktop point of sale: Electron/React interface connected to a Go API, SQLite persistence and ESC/POS file generation for print testing. The public repository holds the documentation, not the source code.",
      technicalDecision: "separate the desktop renderer from the API and local persistence.",
      stack: "Electron · React · Go",
      link: { label: "Documentation", href: PDV_DOCS_URL },
      statusLabel: "Documented MVP",
    },
    {
      id: "volkar-online",
      title: "Volkar Online",
      category: "FRONTEND · SAAS",
      year: "2025",
      badge: "2025",
      glyph: "▥",
      description:
        "SaaS e-commerce web client in Next.js, with SSR/SSG strategies and care for the responsive experience. Source code is not public.",
      technicalDecision: "combine page rendering strategies with a responsive experience.",
      stack: "Next.js · TypeScript",
      statusLabel: "Private code",
    },
    {
      id: "anotar-pedido",
      title: "Anotar Pedido",
      category: "FRONTEND · LANDING PAGE",
      year: "2025",
      badge: "WIP",
      glyph: "↗",
      description:
        "Landing page in Next.js/TypeScript with automated delivery through GitHub Actions and static analysis in SonarQube. In development.",
      technicalDecision: "build in quality and continuous delivery from the start.",
      stack: "Next.js · CI/CD",
      statusLabel: "In development",
    },
  ],
};

export class StaticProjectRepository implements IProjectRepository {
  constructor(private readonly locale: Locale) {}

  async getAll(): Promise<Project[]> {
    return PROJECTS[this.locale];
  }

  async getById(id: string): Promise<Project | undefined> {
    return PROJECTS[this.locale].find((p) => p.id === id);
  }
}
