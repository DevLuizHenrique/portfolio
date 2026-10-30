import type { Experience } from "../entities/Experience";

export interface IGetExperience {
  all(): Promise<Experience[]>;
}
