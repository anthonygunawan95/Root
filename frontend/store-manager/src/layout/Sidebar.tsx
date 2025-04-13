import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BarChart,
  Calendar,
  ChevronDown,
  Coins,
  DollarSign,
  HandIcon,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  PersonStanding,
  Store,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@setia/ui";
import { DropdownMenu } from "@setia/ui";
import { useAuth } from "@clerk/clerk-react";
import { useStore } from "@/hooks";

const menus = [
  { icon: "dashboard", label: "Dashboard", route: ROUTES.HOME },
  { icon: "calendar", label: "Calendar", route: ROUTES.APPOINTMENTS },
  { icon: "fundraising", label: "Fundraising", route: ROUTES.FUNDRAISING },
  { icon: "tips", label: "Tips", route: ROUTES.TIPS },
  { icon: "income", label: "Income", route: ROUTES.AUDIENCE },
  { icon: "audience", label: "Audience", route: ROUTES.AUDIENCE },
  { icon: "analytics", label: "Analytics", route: ROUTES.ANALYTICS },
  { icon: "question", label: "Questions", route: ROUTES.QUESTIONS },
  { icon: "store", label: "Store", route: ROUTES.STORE },
];

const Ellipsis = () => {
  return (
    <button className="ml-auto">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
        <circle cx="5" cy="12" r="1" />
      </svg>
    </button>
  );
};

const NavItem = ({
  icon,
  label,
  route,
  active = false,
}: {
  icon: string;
  label: string;
  route?: string;
  active?: boolean;
}) => {
  return (
    <Link
      to={route || "#"}
      className={`flex items-center gap-3 px-2 py-2 rounded-md ${
        active ? "bg-white/[0.15]" : "hover:bg-[#0d2815]/50"
      }`}
    >
      <div className="w-6 h-6 flex items-center justify-center">
        {icon === "dashboard" && <LayoutDashboard />}
        {icon === "calendar" && <Calendar />}
        {icon === "fundraising" && <HandIcon />}
        {icon === "tips" && <Coins />}
        {icon === "income" && <DollarSign />}
        {icon === "audience" && <PersonStanding />}
        {icon === "analytics" && <BarChart />}
        {icon === "question" && <ExclamationCircleIcon />}
        {icon === "store" && <Store />}
      </div>
      <span className="text-sm">{label}</span>
    </Link>
  );
};

export const Sidebar = () => {
  const { signOut } = useAuth();
  const { store, storeError, storeLoading, refetchStore } = useStore();

  const pathname = window.location.pathname;

  return (
    <div className="w-64 bg-[#1b381e] text-white flex flex-col">
      <div className="p-4 border-b border-[#406744]">
        <div className="flex items-center gap-3">
          <div className="bg-black rounded-md w-10 h-10 flex items-center justify-center">
            <span className="text-white font-bold">R</span>
          </div>
          <div>
            <h2 className="font-medium">Nuara Store</h2>
            <p className="text-xs opacity-70">Free Plan</p>
          </div>
          <button className="ml-auto text-white">
            <ChevronDown size={20} />
          </button>
        </div>
      </div>

      <div className="p-2">
        <div className="bg-[#0d2815] rounded-md p-2 flex items-center mb-4">
          <svg
            className="w-5 h-5 text-white opacity-70"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent border-none text-white placeholder-white placeholder-opacity-70 focus:outline-none text-sm w-full pl-2"
          />
        </div>

        <nav className="space-y-1">
          {menus.map((menu) => (
            <NavItem
              key={menu.icon}
              {...menu}
              active={pathname === menu.route}
            />
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 space-y-6">
        <div className="rounded-lg mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-2">
              <MessageCircle size={16} className="text-[#1b381e]" />
            </div>
            <div>
              <p className="text-sm font-medium">Need assistance?</p>
              <p className="text-xs opacity-70">Find answers and tips here!</p>
            </div>
            <button className="ml-auto">
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-300 overflow-hidden">
            <img
              src={
                store?.user.user_profiles[0].avatarURL ||
                "/placeholder.svg?height=32&width=32"
              }
              alt="Profile"
              width={32}
              height={32}
            />
          </div>
          <div>
            <p className="text-sm font-medium">
              {store?.user.user_profiles[0].username}
            </p>
            <p className="text-xs opacity-70">{store?.user.email}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="ml-auto">
                <Ellipsis />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <div
                  className="flex items-center gap-2"
                  onClick={() => signOut()}
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="mt-4 flex justify-center">
          <img src="/root-icon.png" alt="Root Logo" width={128} height={128} />
        </div>
      </div>
    </div>
  );
};
