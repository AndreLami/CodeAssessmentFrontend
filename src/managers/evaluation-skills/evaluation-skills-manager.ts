import { inject } from "inversify"
import { AppApi } from "../api/app-api"
import { EvaluationSkillsApi } from "../api/features/evaluation-skills"


export class EvaluationSkillsManager {
  private readonly api: EvaluationSkillsApi

  constructor(
      @inject(AppApi) appApi: AppApi
  ) {
      this.api = appApi.skills
  }

  async getSkills() {
      return this.api.getSkills()
  }

} 