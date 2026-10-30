import type { CaseStudy } from "../entities/CaseStudy";

export interface IGetCaseStudy {
  featured(): Promise<CaseStudy>;
}
