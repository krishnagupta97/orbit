import { lazy } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Layout } from "../components/Layout";
import { isAdminSessionValid } from "../utils/adminSession";

// Dynamic imports for route components
const Dashboard = lazy(() =>
  import("../pages/Dashboard").then((module) => ({
    default: module.Dashboard,
  })),
);
const OrderList = lazy(() =>
  import("../pages/Order/OrderList").then((module) => ({
    default: module.OrderList,
  })),
);
const OrderDetails = lazy(() =>
  import("../pages/Order/OrderDetails").then((module) => ({
    default: module.OrderDetails,
  })),
);
const PartnerList = lazy(() =>
  import("../pages/Partner/PartnerList").then((module) => ({
    default: module.PartnerList,
  })),
);
const SourceTagList = lazy(() =>
  import("../pages/SourceTag").then((module) => ({
    default: module.SourceTagList,
  })),
);
const Reports = lazy(() =>
  import("../pages/Reports").then((module) => ({ default: module.Reports })),
);
const LeadList = lazy(() =>
  import("../pages/Leads/LeadList").then((module) => ({
    default: module.LeadList,
  })),
);
const LeadDetails = lazy(() =>
  import("../pages/Leads/LeadDetails").then((module) => ({
    default: module.LeadDetails,
  })),
);
const Settings = lazy(() =>
  import("../pages/Settings").then((module) => ({ default: module.Settings })),
);
const Login = lazy(() =>
  import("../pages/Login").then((module) => ({ default: module.Login })),
);

/**
 * Protected Route Component
 * Checks if user is authenticated
 */
export const ProtectedRoute = () => {
  if (!isAdminSessionValid()) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

/**
 * AdminRoutes Component
 * Defines all admin routes with authentication protection
 * This is used in AppRoutes
 */
export const adminRouteConfig = [
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            index: true,
            element: <Navigate to="/dashboard" replace />,
          },
          {
            path: "dashboard",
            element: <Dashboard />,
          },
          {
            path: "order",
            children: [
              {
                index: true,
                element: <OrderList />,
              },
              {
                path: ":orderId",
                element: <OrderDetails />,
              },
            ],
          },
          {
            path: "partners",
            element: <PartnerList />,
          },
          {
            path: "reports",
            element: <Reports />,
          },
          {
            path: "leads",
            children: [
              {
                index: true,
                element: <LeadList />,
              },
              {
                path: ":cartId",
                element: <LeadDetails />,
              },
            ],
          },
          {
            path: "source-tags",
            element: <SourceTagList />,
          },
          {
            path: "settings",
            element: <Settings />,
          },
          {
            path: "*",
            element: <Navigate to="/dashboard" replace />,
          },
        ],
      },
    ],
  },
];
