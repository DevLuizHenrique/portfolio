import type { Experience } from "@/domain/entities/Experience";
import type { Locale } from "@/domain/entities/Locale";
import type { IExperienceRepository } from "@/domain/repositories/IExperienceRepository";

const EXPERIENCE: Record<Locale, Experience[]> = {
  pt: [
    {
      id: "sinnctech-pleno",
      period: "07/2025 — atual",
      release: "RELEASE ATUAL",
      current: true,
      title: "Desenvolvedor Pleno",
      company: "SINNCTECH · Sistemas corporativos",
      description:
        "Atuação em sistemas corporativos com visão de produto e integração entre camadas. Responsabilidade destacada em arquitetura e componentização frontend, formulários complexos, comunicação com APIs, validação de dados e confiabilidade dos fluxos.",
      tags: ["React · TypeScript", "JavaScript · Integração de APIs", "Arquitetura e componentes", "Formulários complexos"],
    },
    {
      id: "sinnctech-junior",
      period: "06/2024 — 06/2025",
      release: "V1.0",
      current: false,
      title: "Desenvolvedor Júnior",
      company: "SINNCTECH · Início em desenvolvimento",
      description:
        "Desenvolvimento e manutenção de funcionalidades, evolução de componentes, integração de interfaces e consolidação de práticas de desenvolvimento em aplicações corporativas.",
      tags: ["Frontend", "Integração com APIs", "Componentização"],
    },
    {
      id: "dataon-suporte",
      period: "02/2023 — 04/2024",
      release: "V0.2",
      current: false,
      title: "Suporte Técnico",
      company: "DataOn · Suporte e implantação",
      description:
        "Suporte técnico, diagnóstico de sistemas e consultas SQL para análise e investigação de incidentes. Implantação autônoma de clientes e acompanhamento de cronogramas, conectando negócio, desenvolvimento e entrega.",
      tags: ["Diagnóstico de sistemas", "SQL", "Implantação de clientes", "Cronogramas"],
    },
    {
      id: "leal-suporte",
      period: "08/2014 — 08/2016",
      release: "V0.1",
      current: false,
      title: "Suporte Técnico",
      company: "Leal Softwares · Primeira experiência em suporte",
      description:
        "Suporte técnico e diagnóstico de sistemas no contato direto com usuários e rotinas operacionais, construindo uma base sólida em atendimento, entendimento de regras de negócio e apoio à entrega.",
      tags: ["Suporte técnico", "Diagnóstico", "Atendimento a clientes"],
    },
  ],
  en: [
    {
      id: "sinnctech-pleno",
      period: "07/2025 — Present",
      release: "CURRENT RELEASE",
      current: true,
      title: "Mid-Level Software Developer",
      company: "SINNCTECH · Enterprise systems",
      description:
        "Working on enterprise systems with a product mindset and integration across layers. Main responsibilities in frontend architecture and componentization, complex forms, API communication, data validation and workflow reliability.",
      tags: ["React · TypeScript", "JavaScript · API integration", "Architecture and components", "Complex forms"],
    },
    {
      id: "sinnctech-junior",
      period: "06/2024 — 06/2025",
      release: "V1.0",
      current: false,
      title: "Junior Software Developer",
      company: "SINNCTECH · First development role",
      description:
        "Built and maintained features, evolved components, integrated interfaces and consolidated development practices in enterprise applications.",
      tags: ["Frontend", "API integration", "Componentization"],
    },
    {
      id: "dataon-suporte",
      period: "02/2023 — 04/2024",
      release: "V0.2",
      current: false,
      title: "Technical Support Analyst",
      company: "DataOn · Support and onboarding",
      description:
        "Technical support, systems diagnostics and SQL queries to analyze and investigate incidents. Autonomous client onboarding and deployment, plus schedule tracking, connecting business, development and delivery.",
      tags: ["Systems diagnostics", "SQL", "Client onboarding", "Schedule tracking"],
    },
    {
      id: "leal-suporte",
      period: "08/2014 — 08/2016",
      release: "V0.1",
      current: false,
      title: "Technical Support",
      company: "Leal Softwares · First support role",
      description:
        "Technical support and systems diagnostics, working directly with users and their day-to-day operations. Built a solid foundation in client service, understanding business rules and supporting delivery.",
      tags: ["Technical support", "Diagnostics", "Client service"],
    },
  ],
};

export class StaticExperienceRepository implements IExperienceRepository {
  constructor(private readonly locale: Locale) {}

  async getAll(): Promise<Experience[]> {
    return EXPERIENCE[this.locale];
  }
}
