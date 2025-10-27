import { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useInjection } from 'inversify-react';
import { AuthManager } from '../../managers/auth/auth-manager';
import { RegisterComponent } from './components/register/RegisterComponent';
import { LoginComponent } from './components/login/LoginComponent';
import { AuthMode } from './auth-store';
import { LoginStore } from './components/login/login-store';
import { RegisterStore } from './components/register/register-store';
import AppRoutes from '../../routing/routes';


export function modeMatchesPath(mode: AuthMode, path: string) {
  return path.includes(mode)
}

export function getModePath(mode: AuthMode) {
  return mode === 'login' ? AppRoutes.LOGIN : AppRoutes.REGISTRATION
}

export function getPathMode(path: String): AuthMode {
  return path.includes('login') ?
    'login' : 'registration'
}

export function usePathSync(mode: AuthMode) {
  const { pathname } = useLocation()
  const navigate = useNavigate();

  useEffect(() => {
    if (!modeMatchesPath(mode, pathname)) {
      navigate(getModePath(mode), { replace: true });
    }
  }, [mode, pathname])
}

export function AuthScreen() {
  const { pathname } = useLocation()
  const [mode, setMode] = useState<AuthMode>(getPathMode(pathname));

  const authManager = useInjection(AuthManager);
  const registerStore = useMemo(() => new RegisterStore(authManager), [])
  const loginStore = useMemo(() => new LoginStore(authManager), [])

  usePathSync(mode)

  return  (
    <div className="h-screen w-screen 
      fixed left-0 top-0
      flex items-center justify-center p-4
      bg-gradient-to-br from-primary-500 to-accent-400 
    ">
      <div className="
        w-full max-w-md p-8
        bg-white rounded-2xl shadow-xl transition-all duration-300
      ">
          { mode == 'login' ? 
            <LoginComponent store={ loginStore } onChangeMode={ setMode } /> : 
            <RegisterComponent store={ registerStore } onChangeMode={ setMode } /> 
          }
      </div>
    </div>
  );
}