import { lazy, Suspense } from "react";
import Loading from "./components/Loading";
import AppLayout from "./layouts/AppLayout";
import { Navigate } from "react-router-dom";
import NotFound from "./components/PageNotFound";

const DashboardPage = lazy(() => import("./pages/dashboard/index"));
const OrderPage = lazy(() => import("./pages/order/index"));
const CustomerPage = lazy(() => import("./pages/customer/index"));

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
            <DashboardPage />
          </Suspense>
        ),
      },

      {
        path: "/orders",
        element: (
          <Suspense
            fallback={
              <div>
                <Loading />
              </div>
            }
          >
            <OrderPage />
          </Suspense>
        ),
      },
      {
        path: "/customer",
        element: (
          <Suspense
            fallback={
              <div>
                <Loading />
              </div>
            }
          >
            <CustomerPage />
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
