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

export function createContainer(): AppContainer {
  return {
    getPersonalInfo: new GetPersonalInfo(new StaticPersonalInfoRepository()),
    getExperience: new GetExperience(new StaticExperienceRepository()),
    getCaseStudy: new GetCaseStudy(new StaticCaseStudyRepository()),
    getProjects: new GetProjects(new StaticProjectRepository()),
    getSkills: new GetSkills(new StaticSkillRepository()),
  };
}
