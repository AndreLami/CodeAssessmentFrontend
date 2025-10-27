import { Account } from "./account"

export interface User {
  id: number
  accountId: number
  account: Account
  
  firstName: string
  lastName: string
}