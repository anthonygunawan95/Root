import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <div className="min-h-screen bg-black w-screen">
      <main>
        <Outlet />
      </main>
    </div>
  );
};
