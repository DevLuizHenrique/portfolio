import type { SkillGroup } from "../entities/Skill";

export interface IGetSkills {
  groups(): Promise<SkillGroup[]>;
}
