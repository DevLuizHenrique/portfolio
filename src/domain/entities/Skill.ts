export interface SkillGroup {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly glyph: string;
  readonly explainer: string;
  readonly primary: boolean;
  readonly skills: readonly string[];
}
