import type { CaseStudy } from "@/domain/entities/CaseStudy";
import type { ICaseStudyRepository } from "@/domain/repositories/ICaseStudyRepository";

const FEATURED_CASE: CaseStudy = {
  id: "sistema-faturamento-hospitalar",
  kicker: "PROJETO CORPORATIVO · EM PRODUÇÃO",
  title: "Sistema de Auditoria e Faturamento Hospitalar",
  summary:
    "Atuação destacada em arquitetura frontend, formulários complexos e integração com APIs em fluxos usados para registrar, validar e acompanhar documentos de faturamento hospitalar.",
  metrics: [
    { before: "20", after: "5", unit: "min", description: "Tempo médio por documento", badge: "−75%" },
    { before: "5", after: "15", description: "AIHs por pessoa/dia", badge: "3×" },
    { before: "", after: "~150", description: "Usuários do sistema" },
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
      body: "Os indicadores operacionais relatados passaram de aproximadamente 20 para 5 minutos por documento e de 5 para 15 AIHs por pessoa/dia. O resultado reflete a evolução do processo e da solução como um todo.",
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
    "valores aproximados informados no contexto do projeto. A redução de tempo (20 → 5 minutos) equivale a 75%; o volume diário (5 → 15) equivale a 3×. Eles são indicadores diferentes e não devem ser combinados em uma porcentagem única.",
};

export class StaticCaseStudyRepository implements ICaseStudyRepository {
  async getFeatured(): Promise<CaseStudy> {
    return FEATURED_CASE;
  }
}
