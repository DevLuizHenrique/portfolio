import type { Locale } from "@/domain/entities/Locale";
import type { SkillGroup } from "@/domain/entities/Skill";
import type { ISkillRepository } from "@/domain/repositories/ISkillRepository";

const SKILL_GROUPS: Record<Locale, SkillGroup[]> = {
  pt: [
    {
      id: "frontend",
      label: "01 / especialidade profissional",
      title: "Interfaces & integração",
      glyph: "✳",
      explainer: "Meu eixo mais consolidado: React, TypeScript, arquitetura de frontend, integração de APIs e SQL.",
      primary: true,
      skills: [
        "React",
        "TypeScript",
        "JavaScript",
        "Next.js",
        "Integração de APIs",
        "SQL",
        "React Hook Form",
        "TanStack Query",
        "Tailwind CSS",
        "Zod",
      ],
    },
    {
      id: "backend",
      label: "02 / experiência em projetos",
      title: "Serviços & dados",
      glyph: "◈",
      explainer: "Backend que pratico em projetos e soluções próprias, não em cargo corporativo.",
      primary: false,
      skills: ["NestJS", "Node.js", "Go (Golang)", "PostgreSQL", "SQLite", "BullMQ"],
    },
    {
      id: "engineering",
      label: "03 / engenharia & entrega",
      title: "Arquitetura & qualidade",
      glyph: "⚙",
      explainer: "Organização do código, testes, infraestrutura e entrega contínua.",
      primary: false,
      skills: ["Arquitetura de Software", "Docker", "Git", "Vitest", "CI/CD", "GitHub Actions", "Vite", "Electron"],
    },
  ],
  en: [
    {
      id: "frontend",
      label: "01 / professional specialty",
      title: "Interfaces & integration",
      glyph: "✳",
      explainer: "My strongest area: React, TypeScript, frontend architecture, API integration and SQL.",
      primary: true,
      skills: [
        "React",
        "TypeScript",
        "JavaScript",
        "Next.js",
        "API integration",
        "SQL",
        "React Hook Form",
        "TanStack Query",
        "Tailwind CSS",
        "Zod",
      ],
    },
    {
      id: "backend",
      label: "02 / project experience",
      title: "Services & data",
      glyph: "◈",
      explainer: "Backend work I practice in projects and solutions of my own, not in a corporate role.",
      primary: false,
      skills: ["NestJS", "Node.js", "Go (Golang)", "PostgreSQL", "SQLite", "BullMQ"],
    },
    {
      id: "engineering",
      label: "03 / engineering & delivery",
      title: "Architecture & quality",
      glyph: "⚙",
      explainer: "Code organization, testing, infrastructure and continuous delivery.",
      primary: false,
      skills: ["Software Architecture", "Docker", "Git", "Vitest", "CI/CD", "GitHub Actions", "Vite", "Electron"],
    },
  ],
};

export class StaticSkillRepository implements ISkillRepository {
  constructor(private readonly locale: Locale) {}

  async getGroups(): Promise<SkillGroup[]> {
    return SKILL_GROUPS[this.locale];
  }
}
