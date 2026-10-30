import type { CaseStudy } from "../entities/CaseStudy";

export interface ICaseStudyRepository {
  getFeatured(): Promise<CaseStudy>;
}
