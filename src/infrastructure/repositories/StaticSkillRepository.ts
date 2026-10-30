import type { SkillGroup } from "@/domain/entities/Skill";
import type { ISkillRepository } from "@/domain/repositories/ISkillRepository";

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    label: "01 / frontend & web",
    title: "Interfaces & experiência",
    glyph: "✳",
    explainer: "Meu eixo mais consolidado: UI, aplicações React, tipagem e estado.",
    primary: true,
    skills: ["React", "TypeScript", "JavaScript", "Next.js", "React Hook Form", "TanStack Query", "Tailwind CSS", "Zod"],
  },
  {
    id: "backend",
    label: "02 / backend & APIs",
    title: "Serviços & dados",
    glyph: "◈",
    explainer: "Desenvolvimento de APIs e integração entre camadas em projetos e soluções próprias.",
    primary: false,
    skills: ["NestJS", "Node.js", "Go (Golang)", "REST APIs", "PostgreSQL", "SQLite", "BullMQ"],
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
];

export class StaticSkillRepository implements ISkillRepository {
  async getGroups(): Promise<SkillGroup[]> {
    return SKILL_GROUPS;
  }
}
