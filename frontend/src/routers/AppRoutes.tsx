import { lazy } from "react";
import { Routes, Route } from "react-router-dom";

const Dashboard = lazy(() => import("../pages/Dashboard"));
const MemberList = lazy(() => import("../pages/Member/MemberList"));
const ViewMember = lazy(() => import("../pages/Member/ViewMember"));
const AddMember = lazy(() => import("../pages/Member/AddMember"));
const EditMember = lazy(() => import("../pages/Member/EditMember"));
const Report = lazy(() => import("../pages/Report"));
const Logout = lazy(() => import("../pages/Logout"));

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/member" element={<MemberList />} />
      <Route path="/member/add" element={<AddMember />} />
      <Route path="/member/view/:id" element={<ViewMember />} />
      <Route path="/member/edit/:id" element={<EditMember />} />
      <Route path="/report" element={<Report />} />
      <Route path="/logout" element={<Logout />} />
    </Routes>
  );
}
