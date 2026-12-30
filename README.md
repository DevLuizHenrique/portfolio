# Portfólio — Luiz Henrique Ferreira

Portfólio pessoal **LH.OS** construído com **Next.js 16**, **React 19** e **TypeScript**, com visual neo-brutalista em CSS puro (`src/app/globals.css`). O projeto usa separação em camadas (`domain`, `application`, `infrastructure`, `presentation`) para organizar regras, dados e interface com baixo acoplamento.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript 5
- CSS puro (sem framework de UI)
- next/font (DM Sans, Space Grotesk, DM Mono)
- pnpm

## Visão geral

O site existe em português (`/`, `pt-BR`) e em inglês (`/en`), com o seletor **PT / EN** no header. As duas versões têm as seções:

- Hero com mini sistema operacional interativo e o mascote Bit
- Sobre
- Experiência
- Stack
- Estudo de caso (faturamento hospitalar)
- Outros projetos
- Contato

A busca rápida (`Ctrl/⌘ + K` ou o botão de busca do header) navega entre as seções e links externos.

Os dados principais da home são carregados no **server** em `src/app/_shared/PortfolioPage.tsx` e repassados para os componentes de interface por props. O formulário de contato utiliza uma **API Route** (`src/app/api/contact/route.ts`) com validação de payload e seleção de gateway em `src/infrastructure/factories/createContactMessageGateway.ts`.

Também existem duas versões públicas do currículo:

- `public/curriculo.html` (português)
- `public/resume.html` (inglês)

As duas compartilham `public/resume.css`, têm estilos de impressão (`@media print`) e links entre si e para o portfólio.

## Estrutura do projeto

```text
src/
├── app/             # App Router
│   ├── (pt)/        # / — layout raiz com lang="pt-BR"
│   ├── (en)/en/     # /en — layout raiz com lang="en"
│   ├── _shared/     # Página, documento HTML e metadata comuns aos idiomas
│   ├── api/contact/ # Rota de contato
│   ├── robots.ts
│   └── sitemap.ts
├── domain/          # Entidades, gateways e contratos de use cases
├── application/     # Implementações dos use cases
├── infrastructure/  # Repositórios estáticos, gateways e factories
└── presentation/    # Componentes visuais, layout, UI interativa e dicionários (i18n/)
tests/               # Testes com o runner nativo do Node
```

### Pontos importantes

- Leitura de dados da home: `src/app/_shared/PortfolioPage.tsx`
- Composição de use cases por idioma: `createContainer(locale)` em `src/infrastructure/di/container.ts`
- Textos de interface: `src/presentation/i18n/pt.ts` e `src/presentation/i18n/en.ts`
- Dados pessoais estáticos: `src/infrastructure/repositories/StaticPersonalInfoRepository.ts`
- Projetos: `src/infrastructure/repositories/StaticProjectRepository.ts`
- Skills: `src/infrastructure/repositories/StaticSkillRepository.ts`
- Experiência: `src/infrastructure/repositories/StaticExperienceRepository.ts`
- Estudo de caso: `src/infrastructure/repositories/StaticCaseStudyRepository.ts`
- Contato: `src/app/api/contact/route.ts`

## Contato

O envio de mensagem funciona por **gateway configurável**:

1. `CONTACT_WEBHOOK_URL`
2. ou `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` + `CONTACT_TO_EMAIL`

Quando um gateway está configurado, o cartão `new_message.txt` da seção de contato vira um formulário. Sem configuração, ele mostra só o e-mail direto. Como a home é estática, as variáveis precisam existir **no momento do build**.

## Variáveis de ambiente

Crie um `.env.local` com o que fizer sentido para o seu deploy:

```bash
# Opcional: URL pública usada em canonical, hreflang, sitemap, robots e JSON-LD
NEXT_PUBLIC_SITE_URL=

# Opção 1: webhook
CONTACT_WEBHOOK_URL=

# Opção 2: Resend
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
CONTACT_TO_EMAIL=
```

A URL pública do site é resolvida no build, nesta ordem:

1. `NEXT_PUBLIC_SITE_URL`, se preenchida
2. `https://$VERCEL_PROJECT_PRODUCTION_URL`, que a Vercel define sozinha
3. `https://portfolio-luiz-henrique-ferreira.vercel.app`

Só é preciso definir `NEXT_PUBLIC_SITE_URL` para publicar em outro domínio fora da Vercel. Sem ela, nada aponta para `localhost`.

## Rodando localmente

Pré-requisitos:

- Node.js 22.15+ (os testes usam `module.registerHooks`)
- pnpm

```bash
pnpm install
pnpm dev
```

Acesse:

```text
http://localhost:3000
```

## Scripts

```bash
pnpm dev
pnpm lint
pnpm test
pnpm build
pnpm start
```

`pnpm test` usa o runner nativo do Node, sem dependências extras. Cobre os dados e a página renderizada nos dois idiomas, os currículos e a validação do contato.

## Build de produção

```bash
pnpm build
pnpm start
```

## Deploy

Compatível com plataformas que suportam Next.js, como:

- Vercel
- Netlify
- outras infraestruturas Node compatíveis

Para produção, configure:

- uma estratégia de contato (`CONTACT_WEBHOOK_URL` ou credenciais do Resend), se quiser o formulário ativo
- `NEXT_PUBLIC_SITE_URL`, apenas se o domínio não for o da Vercel (veja [Variáveis de ambiente](#variáveis-de-ambiente))

## Princípios adotados

- Separação por camadas para isolar domínio, aplicação, infraestrutura e UI
- Use cases explícitos para leitura de dados e envio de contato
- Renderização server-side para os dados principais da home
- Componentes client apenas onde há interação (mini OS, mascote, busca rápida, formulário)

## Licença

Este repositório inclui o arquivo `LICENSE`.
