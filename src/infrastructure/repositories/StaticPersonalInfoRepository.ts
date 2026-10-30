import type { PersonalInfo } from "@/domain/entities/PersonalInfo";
import type { IPersonalInfoRepository } from "@/domain/repositories/IPersonalInfoRepository";

const PERSONAL_INFO: PersonalInfo = {
  name: "Luiz Henrique Ferreira",
  firstName: "Luiz",
  role: "Desenvolvedor Full Stack",
  location: "Pato Branco, PR",
  available: true,
  email: "lhpf95@gmail.com",
  mainStack: ["React", "TypeScript", "JavaScript", "Next.js", "NestJS", "Go"],
  about: [
    "Sou **Desenvolvedor Full Stack**. Minha experiência profissional mais profunda está em arquitetura de frontend com React, TypeScript e JavaScript, construindo interfaces complexas para sistemas corporativos.",
    "Também desenvolvo soluções com **Next.js, NestJS, Node.js e Go**, conectando interfaces, APIs e persistência de dados. Valorizo separação de responsabilidades, validações confiáveis, legibilidade e decisões técnicas que se traduzam em melhorias reais de uso.",
  ],
  metricsCaveat:
    "Os números apresentados são aproximados e representam indicadores operacionais relatados no contexto do projeto — não uma atribuição exclusiva a uma única funcionalidade.",
  highlights: [
    { icon: "◷", value: "75%", description: "Menor tempo médio por documento: cerca de 20 → 5 minutos." },
    { icon: "↗", value: "3×", description: "Volume diário observado: de cerca de 5 → 15 AIHs por pessoa." },
    { icon: "◎", value: "~150", description: "Usuários no sistema corporativo em que atuo." },
  ],
  contactChannels: [
    {
      kind: "email",
      icon: "✉",
      label: "E-mail",
      value: "lhpf95@gmail.com",
      href: "mailto:lhpf95@gmail.com",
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
      value: "(46) 99139-7534",
      href: "https://wa.me/5546991397534",
      external: true,
    },
    {
      kind: "resume",
      icon: "▤",
      label: "Currículo",
      value: "curriculo.html",
      href: "/curriculo.html",
      external: true,
    },
  ],
};

export class StaticPersonalInfoRepository implements IPersonalInfoRepository {
  async get(): Promise<PersonalInfo> {
    return PERSONAL_INFO;
  }
}
