import type { Experience } from "../entities/Experience";

export interface IExperienceRepository {
  getAll(): Promise<Experience[]>;
}
