import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";

export const Layout = () => {
  return (
    <div className="min-h-screen w-screen bg-gray-50">
      <main className="w-full flex flex-row">
        <Sidebar />
        <Outlet />
      </main>
    </div>
  );
};
