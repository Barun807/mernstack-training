import { Link } from "react-router";

const SideBar = () => {
  return (
    <div className="w-64 bg-slate-900 text-white">
      <div className="text-2xl font-bold p-5 border-b border-slate-700">
        Admin Panel
      </div>

      <div className="flex flex-col p-4 gap-3">
        <Link
          to="/admin/users"
          className="px-4 py-2 rounded hover:bg-slate-700"
        >
          User Management
        </Link>

        <Link
          to="/admin/products"
          className="px-4 py-2 rounded hover:bg-slate-700"
        >
          Product Management
        </Link>
      </div>
    </div>
  );
};

export default SideBar;