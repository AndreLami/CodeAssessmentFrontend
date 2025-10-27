import { observer } from "mobx-react-lite";
import { AuthMode } from "../../auth-store";
import { useNavigate } from "react-router";
import { FormEvent, useState } from "react";
import { RegisterStore } from "./register-store";
import { Spinner } from "../../../../components/Spinner/Spinner";
import AppRoutes from "../../../../routing/routes";
import { useAppRouter } from "../../../../managers/router/app-router";



export const RegisterComponent = observer((
  data: { store: RegisterStore, onChangeMode: (mode: AuthMode) => void }
) => {
  const router = useAppRouter();

  const store = data.store
  const registrationState = store.state

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  

  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    setIsLoading(true);

    try {
      await store.register()
      router.goHome()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return <>
    <div>
        <h2 className="text-3xl font-bold text-primary-700 mb-6">
          Create Account
        </h2>
        
        {error && (
          <div className="bg-error-50 text-error-600 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              name="email"
              value={registrationState.email}
              onChange={(e) => store.updateEmail(e.target.value)}
              placeholder="Email"
              className="w-full px-4 py-3 rounded-lg border border-secondary-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition"
              required
            />
          </div>

          <div>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={registrationState.password}
              onChange={(e) => store.updatePassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-lg border border-secondary-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition"
              required
            />
          </div>

          <div>
            <input
              type={showPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={registrationState.confirmPassword}
              onChange={(e) => store.updateConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
              className="w-full px-4 py-3 rounded-lg border border-secondary-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition"
              required
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="showPassword"
              checked={showPassword}
              onChange={() => setShowPassword(prev => !prev)}
              className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="showPassword" className="ml-2 text-sm text-secondary-600">
              Show password
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-lg transition duration-300 flex items-center justify-center disabled:bg-secondary-400"
          >
            {isLoading ? <Spinner /> : <span>Create Account</span>}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={ () => data.onChangeMode('login') }
            className="text-primary-600 hover:text-primary-700 font-medium transition"
          >
            Already have an account? Sign in
          </button>
        </div>
    </div>
  </>
})