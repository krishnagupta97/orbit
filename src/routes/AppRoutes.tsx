import { useRoutes } from "react-router-dom";
import { adminRouteConfig } from "./AdminRoutes";

/**
 * AppRoutes Component
 * Defines all application routes using react-router-dom
 */
const AppRoutes = () => {
  const routes = useRoutes(adminRouteConfig);

  return routes;
};

export default AppRoutes;
