export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly year: string;
  /** Selo curto exibido na lista do mini OS. */
  readonly badge: string;
  readonly glyph: string;
  readonly description: string;
  readonly technicalDecision: string;
  readonly stack: string;
  readonly link?: ProjectLink;
  readonly statusLabel?: string;
}
