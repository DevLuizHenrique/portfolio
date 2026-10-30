import type { Experience } from "@/domain/entities/Experience";
import type { IExperienceRepository } from "@/domain/repositories/IExperienceRepository";

const EXPERIENCE: Experience[] = [
  {
    id: "sinnc-pleno",
    period: "07/2025 — atual",
    release: "RELEASE ATUAL",
    current: true,
    title: "Desenvolvedor Pleno",
    company: "Sinnc Soluções · Sistemas corporativos",
    description:
      "Atuação em sistemas corporativos com visão de produto e integração entre camadas. Responsabilidade destacada em arquitetura e componentização frontend, formulários complexos, comunicação com APIs, validação de dados e confiabilidade dos fluxos.",
    tags: ["React · TypeScript", "JavaScript · Integração de APIs", "Arquitetura e componentes", "Formulários complexos"],
  },
  {
    id: "sinnc-junior",
    period: "06/2024 — 06/2025",
    release: "V1.0",
    current: false,
    title: "Desenvolvedor Júnior",
    company: "Sinnc Soluções · Início da trajetória profissional",
    description:
      "Desenvolvimento e manutenção de funcionalidades, evolução de componentes, integração de interfaces e consolidação de práticas de desenvolvimento em aplicações corporativas.",
    tags: ["Frontend", "Integração com APIs", "Componentização"],
  },
];

export class StaticExperienceRepository implements IExperienceRepository {
  async getAll(): Promise<Experience[]> {
    return EXPERIENCE;
  }
}
