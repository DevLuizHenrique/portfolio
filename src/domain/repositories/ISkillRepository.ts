import type { SkillGroup } from "../entities/Skill";

export interface ISkillRepository {
  getGroups(): Promise<SkillGroup[]>;
}
