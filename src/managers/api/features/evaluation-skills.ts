import { AxiosInstance } from "axios"
import { EvaluationSkill } from "../models/evaluation-skill"


export interface EvaluationSkillsApi {
  getSkills(): Promise<{ items: EvaluationSkill[]}>
}

export function createEvaluationSkillsApi(client: AxiosInstance): EvaluationSkillsApi {
  return new RemoteEvaluationSkillsApi(client)
}

class RemoteEvaluationSkillsApi implements EvaluationSkillsApi {
  constructor(
      private readonly client: AxiosInstance
  ) {}

  async getSkills(): Promise<{ items: EvaluationSkill[]}> {
      const response = await this.client.get('/evaluation-skills')
      return response.data
  }


}

