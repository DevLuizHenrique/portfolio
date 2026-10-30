import type { Experience } from "@/domain/entities/Experience";
import type { IExperienceRepository } from "@/domain/repositories/IExperienceRepository";
import type { IGetExperience } from "@/domain/usecases/IGetExperience";

export class GetExperience implements IGetExperience {
  constructor(private readonly repository: IExperienceRepository) {}

  async all(): Promise<Experience[]> {
    return this.repository.getAll();
  }
}
