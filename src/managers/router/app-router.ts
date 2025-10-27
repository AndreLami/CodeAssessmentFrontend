import { NavigateFunction, useNavigate } from "react-router";
import AppRoutes from "../../routing/routes";
import { useMemo } from "react";



export class AppRouter {

    constructor(
        private readonly navigation: NavigateFunction
    ) {}

    goHome() {
        this.navigation(AppRoutes.HOME)
    }

    goLogin() {
        this.navigation(AppRoutes.LOGIN)
    }

    goRegister() {
        this.navigation(AppRoutes.REGISTRATION)
    }
    
}

export function useAppRouter() {
    const navigation = useNavigate()
    const router = useMemo(() => new AppRouter(navigation), [navigation])
    return router
}