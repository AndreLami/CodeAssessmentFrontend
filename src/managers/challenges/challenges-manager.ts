import { inject } from "inversify"
import { AppApi } from "../api/app-api"
import { ChallengesApi } from "../api/features/challenges"
import { Challenge, ChallengePreview } from "../api/models/challenge"
import { PaginationParams, PaginatedResult } from "../api/models/pagination"

export class ChallengesManager {
    private readonly api: ChallengesApi

    constructor(
        @inject(AppApi) appApi: AppApi
    ) {
        this.api = appApi.challenges
    }

    async getChallenges(params: PaginationParams): Promise<PaginatedResult<ChallengePreview>> {
        return this.api.getChallenges(params)
    }

    async getChallenge(id: number): Promise<Challenge> {
        return this.api.getChallenge(id)
    }

    async createChallenge(challenge: Challenge): Promise<Challenge> {
        return this.api.createChallenge(challenge)
    }

    async updateChallenge(id: number, challenge: Challenge): Promise<Challenge> {
        return this.api.updateChallenge(id, challenge)
    }
} 