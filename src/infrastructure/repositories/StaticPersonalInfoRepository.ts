import type { Locale } from "@/domain/entities/Locale";
import type { ContactChannel, PersonalInfo } from "@/domain/entities/PersonalInfo";
import type { IPersonalInfoRepository } from "@/domain/repositories/IPersonalInfoRepository";

const EMAIL = "lhpf95@gmail.com";

const contactChannels = (resume: Pick<ContactChannel, "label" | "value">, emailLabel: string, whatsapp: string): ContactChannel[] => [
  {
    kind: "email",
    icon: "✉",
    label: emailLabel,
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
  },
  {
    kind: "linkedin",
    icon: "in",
    label: "LinkedIn",
    value: "linkedin.com/in/luiz-henrique-ferreira-229b87263",
    href: "https://www.linkedin.com/in/luiz-henrique-ferreira-229b87263",
    external: true,
  },
  {
    kind: "github",
    icon: "⌘",
    label: "GitHub",
    value: "github.com/DevLuizHenrique",
    href: "https://github.com/DevLuizHenrique",
    external: true,
  },
  {
    kind: "whatsapp",
    icon: "☎",
    label: "WhatsApp",
    value: whatsapp,
    href: "https://wa.me/5546991397534",
    external: true,
  },
  {
    kind: "resume",
    icon: "▤",
    label: resume.label,
    value: resume.value,
    href: `/${resume.value}`,
    external: true,
  },
];

const PERSONAL_INFO: Record<Locale, PersonalInfo> = {
  pt: {
    name: "Luiz Henrique Ferreira",
    firstName: "Luiz",
    role: "Desenvolvedor Frontend & Full Stack",
    headline: "Desenvolvedor Frontend & Full Stack · React e TypeScript",
    location: "Pato Branco, PR",
    available: true,
    email: EMAIL,
    mainStack: ["React", "TypeScript", "JavaScript", "Next.js", "Integração de APIs", "SQL"],
    about: [
      "Sou **Desenvolvedor Frontend & Full Stack**. Minha especialidade profissional é **React e TypeScript**: arquitetura de frontend, interfaces complexas e integração de APIs em sistemas corporativos. Em projetos, também desenvolvo backend com NestJS, Node.js e Go.",
      "Antes do código, trabalhei com **suporte técnico na DataOn e na Leal Softwares**: diagnóstico de sistemas, consultas SQL, implantação autônoma de clientes e acompanhamento de cronogramas. Essa vivência me ajuda a conectar **negócio, desenvolvimento e entrega**.",
    ],
    metricsCaveat:
      "Os números são aproximados, referem-se ao case de faturamento hospitalar e são resultados do processo como um todo, não de uma única funcionalidade.",
    highlights: [
      { icon: "◷", value: "75%", description: "Redução do tempo médio por documento: 20 → 5 minutos." },
      { icon: "↗", value: "3×", description: "Volume diário observado: 5 → 15 AIHs por pessoa/dia." },
      { icon: "◎", value: "~150", description: "Aproximadamente 150 usuários no sistema corporativo em que atuo." },
    ],
    contactChannels: contactChannels({ label: "Currículo", value: "curriculo.html" }, "E-mail", "(46) 99139-7534"),
  },
  en: {
    name: "Luiz Henrique Ferreira",
    firstName: "Luiz",
    role: "Mid-Level Frontend & Full Stack Developer",
    headline: "Mid-Level Frontend & Full Stack Developer (React & TypeScript)",
    location: "Pato Branco, PR, Brazil",
    available: true,
    email: EMAIL,
    mainStack: ["React", "TypeScript", "JavaScript", "Next.js", "API integration", "SQL"],
    about: [
      "I'm a **Mid-Level Frontend & Full Stack Developer**. My professional specialty is **React and TypeScript**: frontend architecture, complex interfaces and API integration in enterprise systems. In projects, I also build backends with NestJS, Node.js and Go.",
      "Before writing code, I worked in **technical support at DataOn and Leal Softwares**: systems diagnostics, SQL queries, autonomous client onboarding and deployment, and schedule tracking. That background helps me connect **business, development and delivery**.",
    ],
    metricsCaveat:
      "The figures are approximate, refer to the hospital billing case study and reflect the process as a whole, not a single feature.",
    highlights: [
      { icon: "◷", value: "75%", description: "Reduction in average time per document: 20 → 5 minutes." },
      { icon: "↗", value: "3×", description: "Observed daily volume: 5 → 15 AIHs (hospital admission forms) per person/day." },
      { icon: "◎", value: "~150", description: "Approximately 150 users on the enterprise system I work on." },
    ],
    contactChannels: contactChannels({ label: "Resume", value: "resume.html" }, "Email", "+55 (46) 99139-7534"),
  },
};

export class StaticPersonalInfoRepository implements IPersonalInfoRepository {
  constructor(private readonly locale: Locale) {}

  async get(): Promise<PersonalInfo> {
    return PERSONAL_INFO[this.locale];
  }
}
