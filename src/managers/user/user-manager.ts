import { UsersRequest } from "../api/features/users";
import { inject } from "inversify"
import { UsersApi } from "../api/features/users"
import { AppApi } from "../api/app-api"
import { PaginatedResult } from "../api/models/pagination";
import { User } from "../api/models/user";


export class UserManager {

  private readonly usersApi: UsersApi

  constructor(
    @inject(AppApi) private readonly appApi: AppApi
  ) {
    this.usersApi = appApi.users
  }

  async getUsers(params: UsersRequest): Promise<PaginatedResult<User>> {
    return this.usersApi.getUsers(params)
  }
}