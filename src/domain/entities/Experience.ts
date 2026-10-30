export interface Experience {
  readonly id: string;
  readonly period: string;
  readonly release: string;
  readonly current: boolean;
  readonly title: string;
  readonly company: string;
  readonly description: string;
  readonly tags: readonly string[];
}
