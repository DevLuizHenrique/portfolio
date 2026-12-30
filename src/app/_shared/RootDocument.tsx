import { DM_Mono, DM_Sans, Space_Grotesk } from "next/font/google";
import type { Locale } from "@/domain/entities/Locale";
import { getDictionary } from "@/presentation/i18n";
import "../globals.css";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

interface RootDocumentProps {
  readonly locale: Locale;
  readonly children: React.ReactNode;
}

/** <html>/<body> comuns aos layouts raiz de cada idioma. */
export default function RootDocument({ locale, children }: RootDocumentProps) {
  return (
    <html lang={getDictionary(locale).lang} className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
