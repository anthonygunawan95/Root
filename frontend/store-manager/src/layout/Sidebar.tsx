import { classNames } from "@setia/ui";
import { useLocation, useNavigate } from "react-router-dom";
import {
  HomeIcon,
  ShoppingBagIcon,
  CalendarDaysIcon,
  CurrencyDollarIcon,
  UsersIcon,
  ChartBarIcon,
  QuestionMarkCircleIcon,
  BanknotesIcon,
} from "@heroicons/react/24/outline";
import { ROUTES } from "@/constants/routes";

export const Sidebar = () => {
  // check current pathname
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="w-20 lg:w-64 lg:min-w-64 h-screen bg-primary-100 text-white shadow-md fixed z-50 transition-all duration-300 border-r py-20">
      <div className="flex flex-col h-full text-foreground">
        <div className="flex flex-col text-foreground gap-3 pr-6">
          <button
            onClick={() => navigate(ROUTES.HOME)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.HOME ? "bg-primary text-white font-bold" : ""
            )}
          >
            <HomeIcon className="w-6 h-6" strokeWidth={2} />
            <p className="hidden lg:flex">Home</p>
          </button>
          <button
            onClick={() => navigate(ROUTES.STORE)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.STORE ? "bg-primary text-white font-bold" : ""
            )}
          >
            <ShoppingBagIcon className="w-6 h-6" strokeWidth={2} />
            <p className="hidden lg:flex">My Store</p>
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
            <p className="hidden lg:flex">Appointments</p>
          </button>
          <button
            onClick={() => navigate(ROUTES.QUESTIONS)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.QUESTIONS
                ? "bg-primary text-white font-bold"
                : ""
            )}
          >
            <QuestionMarkCircleIcon className="w-6 h-6" strokeWidth={2} />
            <p className="hidden lg:flex">Questions</p>
          </button>
          <button
            onClick={() => navigate(ROUTES.FUNDRAISING)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.FUNDRAISING
                ? "bg-primary text-white font-bold"
                : ""
            )}
          >
            <BanknotesIcon className="w-6 h-6" strokeWidth={2} />
            <p className="hidden lg:flex">Fundraising</p>
          </button>
          <button
            onClick={() => navigate(ROUTES.TIPS)}
            className={classNames(
              "px-4 py-3 rounded-r-full flex items-center gap-3",
              pathname === ROUTES.TIPS ? "bg-primary text-white font-bold" : ""
            )}
          >
            <BanknotesIcon className="w-6 h-6" strokeWidth={2} />
            <p className="hidden lg:flex">Tips</p>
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
            <p className="hidden lg:flex">Income</p>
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
            <p className="hidden lg:flex">Audience</p>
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
            <p className="hidden lg:flex">Analytics</p>
          </button>
        </div>
      </div>
    </div>
  );
};
