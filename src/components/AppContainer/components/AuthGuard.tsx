import AppRoutes from "../../../routing/routes";
import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router";
import { useIsLoggedIn } from "../../../managers/auth/utils/auth-utils";

const UnrestrictedPaths = [AppRoutes.LOGIN, AppRoutes.REGISTRATION];

const canAccess = (route: string, isLoggedIn: boolean) => {
  if (!UnrestrictedPaths.includes(route) && !isLoggedIn) {
    return false
  }

  return true
}

function useIsPageAccessible() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isLoggedIn = useIsLoggedIn()

  const isPageAccessible = useMemo(() => canAccess(pathname, isLoggedIn), [pathname, isLoggedIn])
  useEffect(() => {
    if (!isPageAccessible) {
      navigate(AppRoutes.LOGIN)
    }
  }, [isPageAccessible])

  return isPageAccessible
}

export function AuthGuard(props: any) {
  const isPageAccessible = useIsPageAccessible()

  if (!isPageAccessible) {
    return null;
  }

  return <>
    {props.children} 
  </>
  
}
