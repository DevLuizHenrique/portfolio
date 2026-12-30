import type { Locale } from "@/domain/entities/Locale";
import type { IGetCaseStudy } from "@/domain/usecases/IGetCaseStudy";
import type { IGetExperience } from "@/domain/usecases/IGetExperience";
import type { IGetPersonalInfo } from "@/domain/usecases/IGetPersonalInfo";
import type { IGetProjects } from "@/domain/usecases/IGetProjects";
import type { IGetSkills } from "@/domain/usecases/IGetSkills";

import { GetCaseStudy } from "@/application/usecases/GetCaseStudy";
import { GetExperience } from "@/application/usecases/GetExperience";
import { GetPersonalInfo } from "@/application/usecases/GetPersonalInfo";
import { GetProjects } from "@/application/usecases/GetProjects";
import { GetSkills } from "@/application/usecases/GetSkills";

import { StaticCaseStudyRepository } from "../repositories/StaticCaseStudyRepository";
import { StaticExperienceRepository } from "../repositories/StaticExperienceRepository";
import { StaticPersonalInfoRepository } from "../repositories/StaticPersonalInfoRepository";
import { StaticProjectRepository } from "../repositories/StaticProjectRepository";
import { StaticSkillRepository } from "../repositories/StaticSkillRepository";

export interface AppContainer {
  readonly getPersonalInfo: IGetPersonalInfo;
  readonly getExperience: IGetExperience;
  readonly getCaseStudy: IGetCaseStudy;
  readonly getProjects: IGetProjects;
  readonly getSkills: IGetSkills;
}

export function createContainer(locale: Locale): AppContainer {
  return {
    getPersonalInfo: new GetPersonalInfo(new StaticPersonalInfoRepository(locale)),
    getExperience: new GetExperience(new StaticExperienceRepository(locale)),
    getCaseStudy: new GetCaseStudy(new StaticCaseStudyRepository(locale)),
    getProjects: new GetProjects(new StaticProjectRepository(locale)),
    getSkills: new GetSkills(new StaticSkillRepository(locale)),
  };
}
