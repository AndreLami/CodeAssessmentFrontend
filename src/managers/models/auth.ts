import { User } from "./user";


export type AccessToken = string

export class AuthResponse {
    constructor(
        readonly user: User,
        readonly accessToken: AccessToken,
    ) {}
}

export class AuthSession {
    constructor(
        readonly accessToken: AccessToken
    ) {}
}