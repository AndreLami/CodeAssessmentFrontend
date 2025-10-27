import { User } from "./user"

export enum AccountRole {
  User = 'USER',
  Admin = 'ADMIN',
}

export interface Account {
  id: number
  role: AccountRole
}
