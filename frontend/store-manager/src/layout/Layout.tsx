import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";

export const Layout = () => {
  return (
    <div className="min-h-screen w-full bg-gray-50 overflow-x-hidden">
      <Sidebar />
      <main className="flex flex-row pl-24 lg:pl-64 overflow-x-hidden w-full">
        <Outlet />
      </main>
    </div>
  );
};
