import { lazy } from "react";
const Menu = lazy(() => import("./../pages/Menu"));
const AppRoutes = lazy(() => import("../routers/AppRoutes"));

export default function AppLayout() {
  return (
    <>
      <Menu />
      <div className="container mt-4">
        <AppRoutes />
      </div>
    </>
  );
}
