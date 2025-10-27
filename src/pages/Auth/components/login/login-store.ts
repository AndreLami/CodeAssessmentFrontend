import { makeAutoObservable } from "mobx";
import { AuthManager } from "../../../../managers/auth/auth-manager";
import { z } from "zod";
import { AppError } from "../../../../managers/models/errors/app-error";


export interface LoginState {
  email: string;
  password: string;
}

function createState(): LoginState {
  return {
    email: '',
    password: '',
  }
}

const validationSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
})

export class LoginStore {

  private _state = createState()

  get state() {
    return this._state
  }

  constructor(
    private readonly authManager: AuthManager
  ) {
    makeAutoObservable(this)
  }

  updateEmail(email: string) {
    this._state.email = email
  }

  updatePassword(password: string) {  
    this._state.password = password
  }

  login() {
    this.validate()
    return this.authManager.login(this._state.email, this._state.password)
  }

  private validate() {
    const result = validationSchema.safeParse(this._state)
    
    if (!result.success) {
      throw new AppError(result.error.errors[0].message, 'INVALID_LOGIN_STATE')
    }
  }

}


