import { AxiosInstance } from "axios"
import { AuthSession } from "../models/auth-session"
import { AppError } from "../../models/errors/app-error"
import { User } from "../models/user"
import { Account, AccountRole } from "../models/account"


export interface AuthApi {

    login(email: string, password: string): Promise<AuthSession>
    register(email: string, password: string, passwordConfirmation: string): Promise<AuthSession>

}

export function createAuthApi(client: AxiosInstance): AuthApi {
    return createRemoteApi(client)
}

export function createLocalApi(client: AxiosInstance): AuthApi {
    return new LocalAuthApi(client)
}

export function createRemoteApi(client: AxiosInstance): AuthApi {
    return new RemoteAuthApi(client)
}


type AuthUser = {
    credentials: {
        email: string
        password: string
    }

    user: User 
    account: Account
}

function createNetworkImitatingProxy(target: any) {
    return new Proxy(target, {
        get(target, prop) {
            const origMethod = target[prop];
            if (typeof origMethod == 'function') {
                return function (...args: any[]) {
                    let result = origMethod.apply(target, args)
                    if (typeof result?.then === 'function') {
                        return new Promise((resolve, reject) => {
                            setTimeout(resolve, 300)
                        }).then(result)
                    } else {
                        return result
                    }
                }
            }

            return origMethod
        }
    })
}

class LocalAuthApi implements AuthApi {

    readonly users: AuthUser[] = [
       {
        credentials: {
            email: 'test@test.com',
            password: 'password'
        },
        user:  {
            id: 1,
            accountId: 1,
            firstName: 'Test',
            lastName: 'User'
        },
        account: {
            id: 1,
            role: AccountRole.Admin
        }
       }
    ]

    constructor(
        private readonly client: AxiosInstance,
    ) {}

    register(email: string, password: string, passwordConfirmation: string): Promise<AuthSession> {
        if (password !== passwordConfirmation) {
            throw new AppError('Password and password confirmation do not match', 'PASSWORD_MISMATCH')
        }

        this.users.push({
            credentials: {
                email,
                password
            },
            user: {
                id: this.users.length + 1,
                accountId: 1,
                firstName: 'Test',
                lastName: 'User'
            },
            account: {
                id: this.users.length + 1,
                role: AccountRole.Admin,
            }
        })

        return this.login(email, password)
    }

    async login(email: string, password: string): Promise<AuthSession> {
        const user = this.users.find(u => u.credentials.email === email && u.credentials.password === password)
        if (!user) {
            throw new AppError('Invalid credentials', 'INVALID_CREDENTIALS')
        }

        return {
            accessToken: 'access-token',
            user: user.user,
            account: user.account
        }
    }
    
}

class RemoteAuthApi implements AuthApi {

  constructor(
      private readonly client: AxiosInstance
  ) {}

  async login(email: string, password: string): Promise<AuthSession> {
      const response = await this.client.post('auth/login', {
          email,
          password
      })

      return response.data
  }

  async register(email: string, password: string, passwordConfirmation: string): Promise<AuthSession> {
      const response = await this.client.post('auth/registration', {
          email,
          password,
          passwordConfirmation,
          firstName: 'Test',
          lastName: 'User'
      })

      return response.data
  }

}