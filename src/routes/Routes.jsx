/* eslint-disable react-refresh/only-export-components */
import { Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import PrivateRoute from "./PrivateRoute";
import { PageLoader } from "../components/common/SkeletonCards";

const Home = lazy(() => import("../pages/Home/Home"));
const RecipesExplorer = lazy(
  () => import("../pages/RecipesExplorer/RecipesExplorer")
);
const Favorites = lazy(() => import("../pages/Favorites/Favorites"));
const SingleChefCard = lazy(
  () => import("../components/ChefCard/SingleChefCard")
);
const Login = lazy(() => import("../pages/Login/Login/Login"));
const Register = lazy(() => import("../pages/Login/Register/Register"));
const Blog = lazy(() => import("../pages/Blog/Blog"));
const ErrorPage = lazy(() => import("../pages/Error/Error"));

const withSuspense = (element) => (
  <Suspense fallback={<PageLoader />}>{element}</Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: withSuspense(<ErrorPage />),
    children: [
      {
        path: "/",
        element: withSuspense(<Home />),
      },
      {
        path: "/recipes",
        element: withSuspense(<RecipesExplorer />),
      },
      {
        path: "/favorites",
        element: withSuspense(<Favorites />),
      },
      {
        path: "/chef/:id",
        element: (
          <PrivateRoute>{withSuspense(<SingleChefCard />)}</PrivateRoute>
        ),
      },
      {
        path: "/login",
        element: withSuspense(<Login />),
      },
      {
        path: "/register",
        element: withSuspense(<Register />),
      },
      {
        path: "/blog",
        element: withSuspense(<Blog />),
      },
    ],
  },
]);

export default router;
