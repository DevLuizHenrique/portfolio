import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "Luiz Henrique Ferreira — Full Stack Developer | LH.OS";
const description =
  "Luiz Henrique Ferreira — Desenvolvedor Full Stack. React, TypeScript, JavaScript, Next.js, NestJS e Go. Projetos, arquitetura, APIs e estudos de caso.";
const ogDescription =
  "Da interface à API: React, TypeScript, JavaScript, Next.js, NestJS e Go. Conheça projetos, decisões técnicas e resultados no LH.OS.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: ogDescription,
    url: "/",
    siteName: "LH.OS — Luiz Henrique Ferreira",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary", title, description: ogDescription },
};

export const viewport: Viewport = {
  themeColor: "#f6f3eb",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
