import { createBrowserRouter, RouteObject } from "react-router";
import { App } from "../components/AppContainer/AppContainer";
import AppRoutes from "./routes";
import { Home } from "../pages/Home/Home";
import { AuthScreen } from "../pages/Auth/AuthScreen";
import ColorPaletteScreen from "../pages/Design/ColorPaletteScreen";
import UISamples from "../pages/UISamples/UISamples";
import { MyAssignmentsListScreen } from "../pages/MyAssignments/List/MyAssignmentsListScreen";
import { MyAssignmentDetailsScreen } from "../pages/MyAssignments/Details/MyAssignmentDetailsScreen";
import { ChallengeFormScreen } from "../pages/Challenges/Details/ChallengeFormScreen";
import { NotFoundScreen } from "../pages/NotFound/NotFoundScreen";
import { AdminRouteGuard } from "../components/RouteGuards/AdminRouteGuard";
import { ChallengesScreen } from "../pages/Challenges/List/ChallengesScreen";
import { AssignChallengeScreen } from "../pages/Challenges/Assign/AssignChallengeScreen";
import { ReviewAssignmentsListScreen } from "../pages/ReviewAssignments/List/ReviewAssignmentsListScreen";
import { ReviewAssignmentDetailsScreen } from "../pages/ReviewAssignments/Details/ReviewAssignmentDetailsScreen";

const routesGraph: RouteObject[] = [
    {
        element: <App/>,
        children: [
            { path: AppRoutes.BASE_PATH, element: <Home/> },
            { path: AppRoutes.HOME, element: <Home/> },
            { path: AppRoutes.MY_ASSIGNMENTS, element: <MyAssignmentsListScreen/> },
            { path: AppRoutes.ASSIGNMENT_DETAILS, element: <MyAssignmentDetailsScreen/> },
            { path: AppRoutes.LOGIN, element: <AuthScreen/> },
            { path: AppRoutes.REGISTRATION, element: <AuthScreen/> },
            { path: AppRoutes.COLORS, element: <ColorPaletteScreen/> },
            { path: AppRoutes.EXAMPLES, element: <UISamples/> },
            { 
                path: AppRoutes.CHALLENGES, 
                element: (
                    <AdminRouteGuard>
                        <ChallengesScreen/>
                    </AdminRouteGuard>
                )
            },
            { 
                path: AppRoutes.CREATE_CHALLENGE, 
                element: (
                    <AdminRouteGuard>
                        <ChallengeFormScreen/>
                    </AdminRouteGuard>
                )
            },
            { 
                path: AppRoutes.EDIT_CHALLENGE, 
                element: (
                    <AdminRouteGuard>
                        <ChallengeFormScreen/>
                    </AdminRouteGuard>
                )
            },
            { 
                path: AppRoutes.ASSIGN_CHALLENGE, 
                element: (
                    <AdminRouteGuard>
                        <AssignChallengeScreen/>
                    </AdminRouteGuard>
                )
            },
            { 
                path: AppRoutes.REVIEW_ASSIGNMENTS, 
                element: (
                    <AdminRouteGuard>
                        <ReviewAssignmentsListScreen/>
                    </AdminRouteGuard>
                )
            },
            { 
                path: AppRoutes.REVIEW_ASSIGNMENT_DETAILS, 
                element: (
                    <AdminRouteGuard>
                        <ReviewAssignmentDetailsScreen/>
                    </AdminRouteGuard>
                )
            },
        ]
    },
    { path: AppRoutes.NOT_FOUND, element: <NotFoundScreen/> },
    { path: "*", element: <NotFoundScreen/> }
]

export default createBrowserRouter(routesGraph);