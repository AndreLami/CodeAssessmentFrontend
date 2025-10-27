import { inject } from "inversify";
import { AppConfig } from "../config/app-config";
import axios, { AxiosInstance } from "axios";
import { AuthApi, createAuthApi } from "./features/auth";
import { ChallengesApi, createChallengesApi } from "./features/challenges";
import { AssignmentsApi, createAssignmentsApi } from "./features/assignments";
import { createUsersApi, UsersApi } from "./features/users";
import { createEvaluationSkillsApi, EvaluationSkillsApi } from "./features/evaluation-skills";

export class ApiAccess {
    constructor(
        readonly accessToken: string
    ) {}
}

export function createApiAccess(token: string): ApiAccess {
    return new ApiAccess(token)
}

export class ApiConfiguration {
    constructor(
        readonly baseUrl: string
    ) {}
}

export class AppApi {

    private apiAccess: ApiAccess | null = null
    private readonly client: AxiosInstance

    constructor(
        @inject(AppConfig) configurationProvider: AppConfig
    ) {
        let configuration = configurationProvider.getConfig(ApiConfiguration)
        this.client = this.createClient(configuration.baseUrl)
    }

    setApiAccess(apiAccess: ApiAccess | null) {
        this.apiAccess = apiAccess
    }

    clearApiAccess() {
        this.apiAccess = null
    }

    private _authApi: AuthApi | null = null
    get auth(): AuthApi {
        if (!this._authApi) {
            this._authApi = createAuthApi(this.client)
        }
        
        return this._authApi
    }

    private _challengesApi: ChallengesApi | null = null
    get challenges(): ChallengesApi {
        if (!this._challengesApi) {
            this._challengesApi = createChallengesApi(this.client)
        }
        
        return this._challengesApi
    }

    private _evaluationSkillsApi: EvaluationSkillsApi | null = null
    get skills(): EvaluationSkillsApi {
        if (!this._evaluationSkillsApi) {
            this._evaluationSkillsApi = createEvaluationSkillsApi(this.client)
        }
        
        return this._evaluationSkillsApi
    }

    private _assignmentsApi: AssignmentsApi | null = null
    get assignments(): AssignmentsApi {
        if (!this._assignmentsApi) {
            this._assignmentsApi = createAssignmentsApi(this.client)
        }
        
        return this._assignmentsApi
    }

    private _usersApi: UsersApi | null = null
    get users(): UsersApi {
        if (!this._usersApi) {
            this._usersApi = createUsersApi(this.client)
        }
        
        return this._usersApi
    }


    private createClient(baseUrl: string) {
        const client = axios.create();
        client.interceptors.request.use(async (config) => {
            const token = this.apiAccess?.accessToken;
            if (token) config.headers.Authorization = `Bearer ${token}`;
            
            config.baseURL = baseUrl;
            return config;
        });

        return client
    } 
}