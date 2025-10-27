import { inject } from "inversify"
import { AppApi, createApiAccess } from "../api/app-api"
import { EventBus } from "../../utils/event-bus/event-bus"
import { Account } from "../api/models/account"


class AuthSessionData {
    constructor(
        public readonly token: string,
        public readonly account: Account
    ) {}
}

export interface AuthListener {
    onAuthChanged(): void
}

interface AuthStore {

    storeSession(session: AuthSessionData): void
    restoreSession(): AuthSessionData | null
    clearSession(): void

}

class LocalStorageAuthStore implements AuthStore {
    
    private readonly sessionKey = 'auth.session'
    storeSession(session: AuthSessionData): void {
        localStorage.setItem(this.sessionKey, JSON.stringify(session))
    }

    restoreSession(): AuthSessionData | null {
        const rawData = localStorage.getItem(this.sessionKey)
        if (!rawData) {
            return null
        }

        try {
            return JSON.parse(rawData)
        } catch (error) {
            return null
        }
    }

    clearSession() {
        localStorage.removeItem(this.sessionKey)
    }
}

export class AuthManager {

    private readonly eventBus = new EventBus<AuthListener>()
    private activeSession: AuthSessionData | null = null

    private get api() {
        return this.appApi.auth
    } 
    
    constructor(
        @inject(AppApi) private readonly appApi: AppApi,
        private readonly sessionStore: AuthStore = new LocalStorageAuthStore()
    ) {}

    restoreSession() {
        const sessionData = this.sessionStore.restoreSession()
        this.startSession(sessionData)
    }

    get account(): Account | null {
        return this.activeSession?.account ?? null
    }

    get isLoggedIn(): boolean {
        return this.activeSession !== null
    }

    async login(email: string, password: string) {
        const session = await this.api.login(email, password)
        this.startSession(new AuthSessionData(session.accessToken, session.account))
    }

    async register(email: string, password: string, confirmPassword: string) {
        const session = await this.api.register(email, password, confirmPassword)
        this.startSession(new AuthSessionData(session.accessToken, session.account))
    }

    logout() {
        this.startSession(null)
    }

    subscribe(listener: AuthListener) {
        return this.eventBus.subscribe(listener)
    }

    private notifyAuthChanged() {
        this.eventBus.emit(listener => listener.onAuthChanged())
    }

    private startSession(sessionData: AuthSessionData | null) {
        if (!sessionData) {
            this.activeSession = null
            this.sessionStore.clearSession()
            this.updateApiAccess(null)
        } else {
            this.activeSession = sessionData
            this.sessionStore.storeSession(sessionData)
            this.updateApiAccess(sessionData.token)
        }

        this.notifyAuthChanged()
    }

    private updateApiAccess(token: string | null) {
        const apiAccess = token ? createApiAccess(token) : null
        this.appApi.setApiAccess(
            apiAccess
        )
    }

}
