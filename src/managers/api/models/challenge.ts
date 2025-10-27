import { EvaluationSkill } from "./evaluation-skill"

export function createEmptyChallenge(): Challenge {
    return {
        id: 0,
        name: '',
        description: '',
        evaluationInstructions: '',
        files: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        skills: [],
    }
}

export interface Challenge extends ChallengePreview {
    files: ChallengeFile[]
    skills: EvaluationSkill[]
}

export interface ChallengePreview {
    id: number
    name: string
    description: string
    evaluationInstructions: string,
    createdAt: Date
    updatedAt: Date
}

export interface ChallengeFile {
    id: number
    name: string
    description: string

    type: string

    data: string

    createdAt: Date
    updatedAt: Date
}

