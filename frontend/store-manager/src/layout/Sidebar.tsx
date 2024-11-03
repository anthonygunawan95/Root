import { classNames } from "@setia/ui";
import { useLocation, useNavigate } from "react-router-dom";
import {
  HomeIcon,
  ShoppingBagIcon,
  CalendarDaysIcon,
  CurrencyDollarIcon,
  UsersIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";
import { ROUTES } from "@/constants/routes";

export const Sidebar = () => {
  // check current pathname
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="w-64 min-w-64 h-screen bg-primary-100 text-white shadow-md fixed">
      <div className="flex flex-col h-full text-foreground">
        <div className="flex items-center justify-center h-16 font-bold">
          <h1 className="text-2xl">Store Manager</h1>
        </div>
        <div className="flex flex-col text-foreground gap-3 pr-6">
          <button
            onClick={() => navigate(ROUTES.HOME)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.HOME ? "bg-primary text-white font-bold" : ""
            )}
          >
            <HomeIcon className="w-6 h-6" strokeWidth={2} />
            <p>Home</p>
          </button>
          <button
            onClick={() => navigate(ROUTES.STORE)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.STORE ? "bg-primary text-white font-bold" : ""
            )}
          >
            <ShoppingBagIcon className="w-6 h-6" strokeWidth={2} />
            <p>My Store</p>
          </button>
          <button
            onClick={() => navigate(ROUTES.APPOINTMENTS)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.APPOINTMENTS
                ? "bg-primary text-white font-bold"
                : ""
            )}
          >
            <CalendarDaysIcon className="w-6 h-6" strokeWidth={2} />
            <p>Appointments</p>
          </button>
          <button
            onClick={() => navigate(ROUTES.INCOME)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.INCOME
                ? "bg-primary text-white font-bold"
                : ""
            )}
          >
            <CurrencyDollarIcon className="w-6 h-6" strokeWidth={2} />
            <p>Income</p>
          </button>
          <button
            onClick={() => navigate(ROUTES.AUDIENCE)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.AUDIENCE
                ? "bg-primary text-white font-bold"
                : ""
            )}
          >
            <UsersIcon className="w-6 h-6" strokeWidth={2} />
            <p>Audience</p>
          </button>
          <button
            onClick={() => navigate(ROUTES.ANALYTICS)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.ANALYTICS
                ? "bg-primary text-white font-bold"
                : ""
            )}
          >
            <ChartBarIcon className="w-6 h-6" strokeWidth={2} />
            <p>Analytics</p>
          </button>
        </div>
      </div>
    </div>
  );
};
