import SideBar from "./SideBar";
import { Outlet } from "react-router";

const AdminLayout = () => {
  return (
    <div className="flex h-screen">
      <SideBar />

      <div className="flex-1 p-6 bg-gray-100 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;