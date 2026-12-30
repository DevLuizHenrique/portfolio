import type { Metadata, Viewport } from "next";
import { buildMetadata } from "@/app/_shared/metadata";
import RootDocument from "@/app/_shared/RootDocument";

export const generateMetadata = (): Promise<Metadata> => buildMetadata("pt");

export const viewport: Viewport = {
  themeColor: "#f6f3eb",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="pt">{children}</RootDocument>;
}
