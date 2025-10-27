import { Account as Account } from "./account"
import { User } from "./user"

export interface AuthSession {
  accessToken: string
  
  account: Account
  user: User
}