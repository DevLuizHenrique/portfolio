export type ContactKind = "email" | "whatsapp" | "github" | "linkedin" | "resume";

export interface ContactChannel {
  readonly kind: ContactKind;
  readonly icon: string;
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly external: boolean;
}

export interface Highlight {
  readonly icon: string;
  readonly value: string;
  readonly description: string;
}

export interface PersonalInfo {
  readonly name: string;
  readonly firstName: string;
  readonly role: string;
  /** Título profissional completo, igual nos currículos e nos metadados. */
  readonly headline: string;
  readonly location: string;
  readonly available: boolean;
  readonly email: string;
  readonly mainStack: readonly string[];
  readonly about: readonly string[];
  readonly metricsCaveat: string;
  readonly highlights: readonly Highlight[];
  readonly contactChannels: readonly ContactChannel[];
}
