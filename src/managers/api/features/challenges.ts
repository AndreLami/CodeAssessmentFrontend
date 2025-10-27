import { AxiosInstance } from "axios"
import { Challenge, ChallengePreview } from "../models/challenge"
import { AppError } from "../../models/errors/app-error"
import { PaginationParams, PaginatedResult } from "../models/pagination"

export interface ChallengesApi {
    getChallenges(params: PaginationParams): Promise<PaginatedResult<ChallengePreview>>
    getChallenge(id: number): Promise<Challenge>
    createChallenge(challenge: Challenge): Promise<Challenge>
    updateChallenge(id: number, challenge: Challenge): Promise<Challenge>
}

export function createChallengesApi(client: AxiosInstance): ChallengesApi {
    return createRemoteApi(client)
}

function createLocalApi(client: AxiosInstance): ChallengesApi {
    return new LocalChallengesApi(client)
}
function createRemoteApi(client: AxiosInstance): ChallengesApi {
    return new RemoteChallengesApi(client)
}

class LocalChallengesApi implements ChallengesApi {
    private readonly challenges: Challenge[] = [
        {
            id: 1,
            name: "Basic HTML Challenge",
            description: "Create a simple HTML page with a header and paragraph",
            evaluationInstructions: "Estimate the time it takes to complete the challenge",
            createdAt: new Date(),
            updatedAt: new Date(),
            files: [
                {
                    id: 1,
                    name: "index.html",
                    description: "Main HTML file",
                    type: "html",
                    data: "<!DOCTYPE html>\n<html>\n<head>\n<title>Basic HTML</title>\n</head>\n<body>\n<h1>Welcome</h1>\n<p>This is a paragraph.</p>\n</body>\n</html>",
                    createdAt: new Date(),
                    updatedAt: new Date()
                }
            ]
        },
        {
            id: 2,
            name: "CSS Styling Challenge",
            description: "Style a webpage with CSS",
            evaluationInstructions: "Estimate the time it takes to complete the challenge",
            createdAt: new Date(),
            updatedAt: new Date(),
            files: [
                {
                    id: 2,
                    name: "styles.css",
                    description: "CSS styles file",
                    type: "css",
                    data: "body {\n  font-family: Arial, sans-serif;\n  margin: 0;\n  padding: 20px;\n}\n\nh1 {\n  color: #333;\n}\n\np {\n  line-height: 1.6;\n}",
                    createdAt: new Date(),
                    updatedAt: new Date()
                }
            ]
        }
    ]

    constructor(
        private readonly client: AxiosInstance
    ) {}

    async getChallenges(params: PaginationParams): Promise<PaginatedResult<ChallengePreview>> {
        const { page, pageSize } = params
        const startIndex = (page - 1) * pageSize
        const endIndex = startIndex + pageSize
        
        const paginatedChallenges = this.challenges.slice(startIndex, endIndex)
        const total = this.challenges.length
        const totalPages = Math.ceil(total / pageSize)

        return {
            items: paginatedChallenges.map(({ id, name, description, evaluationInstructions, createdAt, updatedAt }) => ({
                id,
                name,
                description,
                evaluationInstructions,
                createdAt,
                updatedAt
            })),
            total,
            page,
            pageSize,
            totalPages
        }
    }

    async getChallenge(id: number): Promise<Challenge> {
        const challenge = this.challenges.find(c => c.id === id)
        if (!challenge) {
            throw new AppError(`Challenge with id ${id} not found`, 'CHALLENGE_NOT_FOUND')
        }
        return challenge
    }

    async createChallenge(challenge: Challenge): Promise<Challenge> {
        const newChallenge = { ...challenge, id: this.challenges.length + 1 }
        this.challenges.push(newChallenge)
        return newChallenge
    }

    async updateChallenge(id: number, challenge: Challenge): Promise<Challenge> {
        const index = this.challenges.findIndex(c => c.id === id)
        if (index === -1) {
            throw new AppError(`Challenge with id ${id} not found`, 'CHALLENGE_NOT_FOUND')
        }
        this.challenges[index] = challenge
        return challenge
    }
}

class RemoteChallengesApi implements ChallengesApi {
    constructor(
        private readonly client: AxiosInstance
    ) {}

    async getChallenges(params: PaginationParams): Promise<PaginatedResult<ChallengePreview>> {
        const response = await this.client.get('/challenges', { params })
        return response.data
    }

    async getChallenge(id: number): Promise<Challenge> {
        const response = await this.client.get(`/challenges/${id}`)
        return response.data
    }

    async createChallenge(challenge: Challenge): Promise<Challenge> {
        const response = await this.client.post('/challenges', challenge)
        return response.data
    }

    async updateChallenge(id: number, challenge: Challenge): Promise<Challenge> {
        const response = await this.client.put(`/challenges/${id}`, challenge)
        return response.data
    }

}