import { inject } from "inversify"
import { AppApi } from "../api/app-api"
import { AssignmentsApi } from "../api/features/assignments"
import { PaginationParams, PaginatedResult } from "../api/models/pagination"
import { ChallengeAssignment, MyAssignmentListItem, ReviewAssignmentListItem, ChallengeFile } from "../api/models/assignment"

export class AssignmentsManager {
    private readonly api: AssignmentsApi

    constructor(
        @inject(AppApi) appApi: AppApi
    ) {
        this.api = appApi.assignments
    }

    async getReviewAssignments(params: PaginationParams): Promise<PaginatedResult<ReviewAssignmentListItem>> {
        return this.api.getReviewAssignments(params)
    }

    async getMyAssignments(params: PaginationParams): Promise<PaginatedResult<MyAssignmentListItem>> {
        return this.api.getMyAssignments(params)
    }

    async getAssignment(id: number): Promise<ChallengeAssignment> {
        return this.api.getAssignment(id)
    }

    async assignChallenge(
        challengeId: number, accountId: number, motivation: string
    ): Promise<void> {
        return this.api.assignChallenge(challengeId, accountId, motivation)
    }

    async submitAttempt(attemptId: number, files: ChallengeFile[]): Promise<ChallengeAssignment> {
        return this.api.submitAttempt(attemptId, files)
    }

    async createNewAttempt(assignmentId: number): Promise<ChallengeAssignment> {
        return this.api.createNewAttempt(assignmentId)
    }
} 