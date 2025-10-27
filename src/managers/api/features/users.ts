import { AxiosInstance } from "axios"
import { PaginatedResult, PaginationParams } from "../models/pagination"
import { User } from "../models/user"


export interface UsersRequest extends PaginationParams {
  name: string
}
export interface UsersApi {
  getUsers(params: UsersRequest): Promise<PaginatedResult<User>>
}

export function createUsersApi(client: AxiosInstance): UsersApi {
  return new RemoteUsersApi(client)
}

class RemoteUsersApi implements UsersApi {
  constructor(private readonly client: AxiosInstance) {}

  async getUsers(params: UsersRequest): Promise<PaginatedResult<User>> {
    const response = await this.client.get<PaginatedResult<User>>('/users', { params })
    return response.data
  }
}