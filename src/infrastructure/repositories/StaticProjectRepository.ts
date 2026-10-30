import type { Project } from "@/domain/entities/Project";
import type { IProjectRepository } from "@/domain/repositories/IProjectRepository";

const PROJECTS: Project[] = [
  {
    id: "pdv-elektron",
    title: "PDV-Elektron",
    category: "FULL STACK · DESKTOP",
    year: "2026",
    glyph: "▤",
    description:
      "MVP de PDV desktop: interface Electron/React conectada a API em Go, persistência SQLite e geração de arquivos ESC/POS para testes de impressão.",
    technicalDecision: "separar renderer desktop da API e persistência local.",
    stack: "Electron · React · Go",
    link: { label: "Repositório", href: "https://github.com/DevLuizHenrique/PDV-Elekton" },
  },
  {
    id: "volkar-online",
    title: "Volkar Online",
    category: "FRONTEND · SAAS",
    year: "2025",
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
    glyph: "↗",
    description:
      "Landing page em Next.js/TypeScript com automação de entrega via GitHub Actions e análise estática no SonarQube. Em desenvolvimento.",
    technicalDecision: "incorporar qualidade e entrega contínua desde a base.",
    stack: "Next.js · CI/CD",
    statusLabel: "Em desenvolvimento",
  },
];

export class StaticProjectRepository implements IProjectRepository {
  async getAll(): Promise<Project[]> {
    return PROJECTS;
  }

  async getById(id: string): Promise<Project | undefined> {
    return PROJECTS.find((p) => p.id === id);
  }
}
