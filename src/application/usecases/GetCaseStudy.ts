import type { CaseStudy } from "@/domain/entities/CaseStudy";
import type { ICaseStudyRepository } from "@/domain/repositories/ICaseStudyRepository";
import type { IGetCaseStudy } from "@/domain/usecases/IGetCaseStudy";

export class GetCaseStudy implements IGetCaseStudy {
  constructor(private readonly repository: ICaseStudyRepository) {}

  async featured(): Promise<CaseStudy> {
    return this.repository.getFeatured();
  }
}
