export interface CaseMetric {
  readonly before: string;
  readonly after: string;
  readonly unit?: string;
  readonly description: string;
  readonly badge?: string;
}

export interface CaseChapter {
  readonly index: string;
  readonly title: string;
  readonly body: string;
}

export interface EngineeringNote {
  readonly title: string;
  readonly body: string;
}

export interface CaseStudy {
  readonly id: string;
  readonly kicker: string;
  readonly title: string;
  readonly summary: string;
  readonly metrics: readonly CaseMetric[];
  readonly chapters: readonly CaseChapter[];
  readonly notes: readonly EngineeringNote[];
  readonly notesFootnote: string;
  readonly tags: readonly string[];
  readonly href?: string;
  readonly linkLabel?: string;
  readonly metricsDisclaimer: string;
}
