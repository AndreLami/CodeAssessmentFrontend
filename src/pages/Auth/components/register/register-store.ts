import { makeAutoObservable } from "mobx";
import { AuthManager } from "../../../../managers/auth/auth-manager";
import { z } from "zod";
import { AppError } from "../../../../managers/models/errors/app-error";

export interface RegisterState {
  email: string;
  password: string;
  confirmPassword: string;
}

function createState(): RegisterState {
  return {
    email: '',
    password: '',
    confirmPassword: '',
  }
}

const validationSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  confirmPassword: z.string().min(8, 'Password must be at least 8 characters long'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export class RegisterStore {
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

  updateConfirmPassword(confirmPassword: string) {
    this._state.confirmPassword = confirmPassword
  }

  async register() {
    this.validate()
    await this.authManager.register(this._state.email, this._state.password, this._state.confirmPassword)
  }

  private validate() {
    const result = validationSchema.safeParse(this._state)
    
    if (!result.success) {
      throw new AppError(result.error.errors[0].message, 'INVALID_REGISTER_STATE')
    }
  }

}