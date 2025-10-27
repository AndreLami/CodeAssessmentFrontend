import { AxiosInstance } from "axios"
import { ChallengeAssignment, MyAssignmentListItem, ReviewAssignmentListItem } from "../models/assignment"
import { PaginationParams, PaginatedResult } from "../models/pagination"
import { ChallengeFile } from "../models/challenge"

export interface AssignmentsApi {
    getReviewAssignments(params: PaginationParams): Promise<PaginatedResult<ReviewAssignmentListItem>>
    getMyAssignments(params: PaginationParams): Promise<PaginatedResult<MyAssignmentListItem>>
    getAssignment(id: number): Promise<ChallengeAssignment>
    assignChallenge(challengeId: number, accountId: number, motivation: string): Promise<void>
    submitAttempt(attemptId: number, files: ChallengeFile[]): Promise<ChallengeAssignment>
    createNewAttempt(assignmentId: number): Promise<ChallengeAssignment>
}

export function createAssignmentsApi(client: AxiosInstance): AssignmentsApi {
    return createRemoteApi(client)
}

export function createRemoteApi(client: AxiosInstance): AssignmentsApi {
    return new RemoteAssignmentsApi(client)
}

export class RemoteAssignmentsApi implements AssignmentsApi {
    constructor(
        private readonly client: AxiosInstance
    ) {}

    async getMyAssignments(params: PaginationParams): Promise<PaginatedResult<MyAssignmentListItem>> {    
        const response = await this.client.get('/assignments/my', { params })
        return response.data
    }

    async getReviewAssignments(params: PaginationParams): Promise<PaginatedResult<ReviewAssignmentListItem>> {
        const response = await this.client.get('/assignments/review', { params })
        return response.data
    }

    async getAssignment(id: number): Promise<ChallengeAssignment> {
        const response = await this.client.get(`/assignments/${id}`)
        return response.data
    }

    async assignChallenge(challengeId: number, accountId: number, motivation: string): Promise<void> {
        const response = await this.client.post(`/assignments`, { challengeId, accountId, motivation })
        return response.data
    }

    async submitAttempt(attemptId: number, files: ChallengeFile[]): Promise<ChallengeAssignment> {
        const response = await this.client.post(`/assignments/attempts/submition`, { attemptId, files })
        return response.data
    }

    async createNewAttempt(assignmentId: number): Promise<ChallengeAssignment> {
        const response = await this.client.post(`/assignments/attempts/new`, { assignmentId })
        return response.data
    }
}
