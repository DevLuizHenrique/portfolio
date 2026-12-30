import type { CaseStudy } from "@/domain/entities/CaseStudy";
import type { Locale } from "@/domain/entities/Locale";
import type { ICaseStudyRepository } from "@/domain/repositories/ICaseStudyRepository";

const FEATURED_CASE: Record<Locale, CaseStudy> = {
  pt: {
    id: "sistema-faturamento-hospitalar",
    kicker: "PROJETO CORPORATIVO · EM PRODUÇÃO",
    title: "Sistema de Auditoria e Faturamento Hospitalar",
    summary:
      "Atuação destacada em arquitetura frontend, formulários complexos e integração com APIs em fluxos usados para registrar, validar e acompanhar documentos de faturamento hospitalar.",
    metrics: [
      { before: "20", after: "5", unit: "min", description: "Tempo médio por documento", badge: "−75%" },
      { before: "5", after: "15", description: "AIHs por pessoa/dia", badge: "3×" },
      { before: "", after: "~150", description: "Usuários no sistema (aprox.)" },
    ],
    chapters: [
      {
        index: "01 / CONTEXTO",
        title: "O desafio",
        body: "O processo de digitação de documentos hospitalares envolve muitos campos, regras de negócio e verificações. O esforço manual e as inconsistências tornam a operação mais lenta.",
      },
      {
        index: "02 / MINHA ATUAÇÃO",
        title: "O que construí",
        body: "Atuei em arquitetura e componentização de interfaces, formulários complexos, integrações com APIs, fluxos de validação, tratamento de erros e acompanhamento de produtividade.",
      },
      {
        index: "03 / RESULTADOS",
        title: "O que mudou",
        body: "O tempo médio por documento caiu de 20 para 5 minutos (75%) e o volume diário observado foi de 5 para 15 AIHs por pessoa/dia (3×), em um sistema com aproximadamente 150 usuários. São resultados do processo como um todo, não de uma funcionalidade isolada.",
      },
    ],
    notes: [
      {
        title: "Organização do frontend",
        body: "Organização por funcionalidades, separação entre componentes, hooks de lógica, serviços e transformação de dados. Objetivo: facilitar evolução de fluxos complexos sem concentrar regras na camada visual.",
      },
      {
        title: "Formulários e validação",
        body: "React Hook Form e Zod para lidar com estados de formulários, validação e feedback claro de inconsistências, reduzindo retrabalho e decisões ambíguas para quem opera o sistema.",
      },
      {
        title: "Dados remotos e UX",
        body: "Integração com APIs, tratamento de loading, erros e estados assíncronos, além de dashboards operacionais. Prioridade: previsibilidade para o usuário e código sustentável.",
      },
    ],
    notesFootnote: "A arquitetura interna é descrita em alto nível para preservar informações do projeto.",
    tags: ["React", "TypeScript", "React Hook Form", "Zod", "TanStack Query"],
    href: "https://sinnc.pages.dev/",
    linkLabel: "Conhecer a plataforma",
    metricsDisclaimer:
      "valores aproximados que refletem a melhoria do processo e da solução como um todo. A redução de tempo (20 → 5 minutos) equivale a 75%; o volume diário (5 → 15 AIHs) equivale a 3×. São indicadores diferentes e não devem ser combinados em uma porcentagem única.",
  },
  en: {
    id: "sistema-faturamento-hospitalar",
    kicker: "ENTERPRISE PROJECT · IN PRODUCTION",
    title: "Hospital Auditing and Billing System",
    summary:
      "Key role in frontend architecture, complex forms and API integration across the workflows used to record, validate and track hospital billing documents.",
    metrics: [
      { before: "20", after: "5", unit: "min", description: "Average time per document", badge: "−75%" },
      { before: "5", after: "15", description: "AIHs per person/day", badge: "3×" },
      { before: "", after: "~150", description: "System users (approx.)" },
    ],
    chapters: [
      {
        index: "01 / CONTEXT",
        title: "The challenge",
        body: "Entering hospital documents, such as AIHs (Brazilian hospital admission authorizations), involves many fields, business rules and checks. Manual effort and inconsistencies slow the operation down.",
      },
      {
        index: "02 / MY ROLE",
        title: "What I built",
        body: "I worked on interface architecture and componentization, complex forms, API integrations, validation flows, error handling and productivity tracking.",
      },
      {
        index: "03 / RESULTS",
        title: "What changed",
        body: "Average time per document dropped from 20 to 5 minutes (75%) and the observed daily volume went from 5 to 15 AIHs per person/day (3×), on a system with approximately 150 users. These results come from the process as a whole, not from an isolated feature.",
      },
    ],
    notes: [
      {
        title: "Frontend organization",
        body: "Feature-based structure, with components, logic hooks, services and data transformation kept apart. Goal: let complex workflows evolve without concentrating rules in the visual layer.",
      },
      {
        title: "Forms and validation",
        body: "React Hook Form and Zod to handle form state, validation and clear feedback on inconsistencies, reducing rework and ambiguous decisions for the people operating the system.",
      },
      {
        title: "Remote data and UX",
        body: "API integration, handling of loading, errors and asynchronous states, plus operational dashboards. Priority: predictability for the user and maintainable code.",
      },
    ],
    notesFootnote: "The internal architecture is described at a high level to protect project information.",
    tags: ["React", "TypeScript", "React Hook Form", "Zod", "TanStack Query"],
    href: "https://sinnc.pages.dev/",
    linkLabel: "Visit the platform",
    metricsDisclaimer:
      "approximate figures that reflect the improvement of the process and the solution as a whole. The time reduction (20 → 5 minutes) equals 75%; the daily volume (5 → 15 AIHs) equals 3×. They are different indicators and should not be combined into a single percentage.",
  },
};

export class StaticCaseStudyRepository implements ICaseStudyRepository {
  constructor(private readonly locale: Locale) {}

  async getFeatured(): Promise<CaseStudy> {
    return FEATURED_CASE[this.locale];
  }
}
