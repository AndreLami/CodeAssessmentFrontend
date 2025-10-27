import { Account } from "./account"
import { Challenge, ChallengeFile, ChallengePreview } from "./challenge"
import { User } from "./user"

export enum ChallengeAssignmentStatus {
  New = 'New',
  InProgress = 'InProgress',
  Declined = 'Declined',
  Completed = 'Completed',
} 

export interface MyAssignmentListItem {
  id: number
  accountId: number
  
  motivation?: string
  status: ChallengeAssignmentStatus
  declineReason?: string

  challenge: ChallengePreview

  dueDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface ReviewAssignmentListItem {
  id: number
  accountId: number
  
  motivation?: string
  status: ChallengeAssignmentStatus
  declineReason?: string

  challenge: ChallengePreview
  account: Account & { user: User }

  dueDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface ChallengeAssignment extends MyAssignmentListItem {
  attempts: ChallengeAttempt[]
  challenge: Challenge
}

export enum ChallengeAttemptStatus {
  New = 'New',
  Submitted = 'Submitted',
  Accepted = 'Accepted',
  Failed = 'Failed',
} 

export interface ChallengeAttempt {
  id: number
  files: ChallengeFile[]
  status: ChallengeAttemptStatus
  comment: string | null
  createdAt: Date
  updatedAt: Date
  evaluation: ChallengeEvaluation | null
}

export interface ChallengeEvaluation {
  id: number
  score: number
  feedback: string
  privateComments?: string | null
  passed: boolean
  quality: string
  functionality: string
  readability: string
  attemptId: number
  createdAt: Date
  updatedAt: Date
  skills: {
    evaluations: [
      { name: string, level: string }
    ] 
  }
}

