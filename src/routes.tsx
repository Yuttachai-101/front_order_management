import { lazy, Suspense } from "react";
import Loading from "./components/Loading";
import AppLayout from "./layouts/AppLayout";
import { Navigate } from "react-router-dom";
import NotFound from "./components/PageNotFound";

const DashBoardPage = lazy(() => import("./pages/dashboard/index"));

const routes = [
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      {
        path: "/dashboard",
        element: (
          <Suspense
            fallback={
              <div>
                <Loading />
              </div>
            }
          >
            <DashBoardPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/*",
    element: <NotFound />,
  },
];

export default routes;
