import { Suspense, } from "react";
import { Outlet, RouterProvider } from 'react-router';
import { Provider } from "inversify-react";
import { useServiceBootstrap } from "../../managers/services";
import { AuthGuard } from "./components/AuthGuard";
import MainContainer from "./components/MainContainer";
import AppRouter from './../../routing/router'
import { Snackbar } from "../Snackbar/Snackbar";

export function AppContainer() {
  return <RouterProvider router={AppRouter} />
};

export function App() {
  const services = useServiceBootstrap()
  if (!services) {
    return <div>Loading...</div>
  }

  return (
    <Provider container={services}>
      <AuthGuard>
        <MainContainer>
          <Suspense fallback={<span>Loading...</span>}>
            <Outlet />
          </Suspense>
          <Snackbar />
        </MainContainer>
      </AuthGuard>
    </Provider>
  );
}