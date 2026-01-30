import { Link } from 'react-router-dom'
import {
  CheckIcon,
  ChevronDown,
  ChevronDownIcon,
  LogOut,
  MessageCircle,
  UserIcon,
} from 'lucide-react'
import { ROUTES } from '@/constants/routes'
import { ChartBarIcon, CheckBadgeIcon } from '@heroicons/react/24/outline'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@setia/ui'
import { DropdownMenu } from '@setia/ui'
import { useAuth } from '@clerk/clerk-react'
import { useWhoami } from '@/hooks/auth/useWhoami'
import { useStore } from '@/features/store/hooks'
import { useStoreState } from '@/state/useStoreState'
import { withTimestamp } from '@/utils/function'
import { useState } from 'react'
import { CopyIcon } from '@/components/tiptap-icons/copy-icon'

const menus = [
  { icon: 'dashboard', label: 'Dashboard', route: ROUTES.HOME },
  { icon: 'store', label: 'My Store', route: ROUTES.STORE },
  { icon: 'calendar', label: 'Calendar', route: ROUTES.CALENDAR_BOOKING },
  { icon: 'fundraising', label: 'Fundraising', route: ROUTES.FUNDRAISING },
  { icon: 'tips', label: 'Tips', route: ROUTES.TIPS },
  { icon: 'income', label: 'Income', route: ROUTES.INCOME },
  // { icon: "audience", label: "Audience", route: ROUTES.AUDIENCE },
  { icon: 'analytics', label: 'Analytics', route: ROUTES.ANALYTICS },
  { icon: 'question', label: 'Questions', route: ROUTES.QUESTIONS },
]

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
  )
}

const analyticsMenus = [{ label: 'Analytics', route: ROUTES.ANALYTICS }]
const myStoreMenus = [
  { label: 'Themes', route: ROUTES.THEMES },
  { label: 'Product Listing', route: ROUTES.STORE },
  { label: 'Calendar Booking', route: ROUTES.CALENDAR_BOOKING },
  { label: 'Fundraising', route: ROUTES.FUNDRAISING },
  { label: 'Tips', route: ROUTES.TIPS },
  { label: 'QnA', route: ROUTES.QUESTIONS },
]
const earningsMenus = [
  { label: 'My Project', route: ROUTES.EARNINGS },
  { label: 'Wallet', route: ROUTES.EARNINGS_WALLET },
]
const NavItem = ({
  label,
  route,
  active = false,
}: {
  label: string
  route: string
  active: boolean
}) => {
  return (
    <Link
      to={route}
      className={`flex items-center gap-3 px-3 pl-10 py-2 rounded-md transition-all duration-300 ${
        active
          ? 'bg-white/[0.15] opacity-100'
          : 'hover:bg-white/5 opacity-70 hover:opacity-100'
      }`}
    >
      <span>{label}</span>
    </Link>
  )
}

export const Sidebar = () => {
  const { signOut } = useAuth()
  const { store, storeError, storeLoading, refetchStore } = useStore()
  const { data: whoami } = useWhoami()

  const { avatar, storeName } = useStoreState()

  const pathname = window.location.pathname

  const isOnboarding = pathname.startsWith('/onboarding')

  // copy
  const [isCopied, setIsCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(`https://store.rootnow.online/${store?.slug}`)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 3000)
  }

  if (isOnboarding) return null

  return (
    <div className="w-[288px] bg-primary text-white flex flex-col">
      <div className="p-2 py-4 border-b border-[#406744]">
        <div className="flex items-center gap-3 bg-white/10 p-2 rounded-md">
          <div className="bg-black rounded-md w-10 h-10 flex items-center justify-center">
            {avatar ? (
              <img
                src={withTimestamp(avatar)}
                alt="Profile"
                className="w-full h-full object-cover rounded-md"
              />
            ) : (
              <span className="text-white font-bold">{storeName?.[0]}</span>
            )}
          </div>
          <div>
            <h2 className="font-medium">{storeName || 'No store yet'}</h2>
            {/* <p className="text-xs opacity-70">Free Plan</p> */}
            <div className="flex flex-row items-center gap-1 cursor-pointer">
              <p
                className="text-xs text-[#87C1A6] opacity-100 hover:underline underline-offset-2 truncate width-[170px]"
                onClick={() => {
                  window.open(
                    `https://store.rootnow.online/${store?.slug}`,
                    '_blank'
                  )
                }}
              >
                {`store.rootnow.online/${store?.slug}`}
              </p>
              <Button
                size="icon"
                variant="text"
                className="!p-0 !h-4 !w-4"
                onClick={handleCopy}
              >
                {isCopied ? (
                  <CheckIcon className="w-3 h-3 text-[#87C1A6]" />
                ) : (
                  <CopyIcon className="w-3 h-3 text-[#87C1A6] fill-white" />
                )}
              </Button>
            </div>
          </div>
          {/* <button className="ml-auto text-white">
            <ChevronDown size={20} />
          </button> */}
        </div>
      </div>

      <div className="p-2 pb-0">
        <div className="bg-[#0d2815] rounded-md p-2 flex items-center mb-2">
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
      </div>
      <div className="p-2 pt-0 h-full overflow-y-auto">
        <nav className="space-y-1">
          {/** Dashboard link */}
          <Link
            to={ROUTES.HOME}
            className={`flex items-center gap-3 px-2 py-2 rounded-md ${
              pathname === ROUTES.HOME ? 'bg-white/[0.15]' : 'hover:bg-white/5'
            }`}
          >
            <img src="/dashboard.svg" alt="Dashboard" className="h-5 w-5" />
            <span>Dashboard</span>
          </Link>

          {/** Profile link */}
          <Link
            to={ROUTES.PROFILE}
            className={`flex items-center gap-3 px-2 py-2 rounded-md ${
              pathname === ROUTES.PROFILE
                ? 'bg-white/[0.15]'
                : 'hover:bg-white/5'
            }`}
          >
            <UserIcon className="h-5 w-5 fill-white" />
            <span>My Profile</span>
          </Link>

          {/** My store accordion */}
          <Accordion type="multiple" className="border-0">
            <AccordionItem value="store" className="border-0">
              <AccordionTrigger className="w-full p-2 flex flex-row items-center justify-between border-0">
                <div className="flex flex-row items-center gap-3">
                  <img src="/store.svg" alt="Store" className="h-5 w-5" />
                  <span>My Store</span>
                </div>
                <ChevronDownIcon className="h-5 w-5 transition-all duration-300" />
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-1">
                {myStoreMenus.map((menu) => (
                  <NavItem
                    key={menu.label}
                    {...menu}
                    active={pathname === menu.route}
                  />
                ))}
              </AccordionContent>
            </AccordionItem>

            {/** Earnings accordion */}
            <Accordion type="multiple" className="border-0">
              <AccordionItem value="store" className="border-0">
                <AccordionTrigger className="w-full p-2 flex flex-row items-center justify-between border-0">
                  <div className="flex flex-row items-center gap-3">
                    <img src="/fund.svg" alt="Earnings" className="h-5 w-5" />
                    <span>Earnings</span>
                  </div>
                  <ChevronDownIcon className="h-5 w-5 transition-all duration-300" />
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-1">
                  {earningsMenus.map((menu) => (
                    <NavItem
                      key={menu.label}
                      {...menu}
                      active={pathname === menu.route}
                    />
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Link
              to={ROUTES.ANALYTICS}
              className={`flex items-center gap-3 px-2 py-2 rounded-md ${
                pathname === ROUTES.ANALYTICS
                  ? 'bg-white/[0.15]'
                  : 'hover:bg-white/5'
              }`}
            >
              <ChartBarIcon className="h-5 w-5" />
              <span>Analytics</span>
            </Link>
            <Link
              to={ROUTES.VERIFICATION}
              className={`flex items-center gap-3 px-2 py-2 rounded-md ${
                pathname === ROUTES.VERIFICATION
                  ? 'bg-white/[0.15]'
                  : 'hover:bg-white/5'
              }`}
            >
              <CheckBadgeIcon className="h-5 w-5" />
              <span>Verification</span>
            </Link>
          </Accordion>
        </nav>
      </div>

      <div className="mt-auto p-4 space-y-6">
        <div className="rounded-lg mb-0">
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
          <div className="w-8 h-8 rounded-full bg-gray-300">
            {avatar ? (
              <img
                src={avatar || '/placeholder.svg?height=32&width=32'}
                alt="Profile"
                width={32}
                height={32}
                className="min-w-8 min-h-8 w-8 h-8"
              />
            ) : (
              <div className="h-8 w-8 min-h-8 min-w-8 bg-neutral-200 rounded-full items-center justify-center flex flex-col">
                <p className="text-xs text-black opacity-70">
                  {whoami?.whoami.fullName.split(' ')[0][0] || ''}
                  {whoami?.whoami.fullName.split(' ')[1][0] || ''}
                </p>
              </div>
            )}
          </div>
          <div className="w-full max-w-[200px]">
            <p className="text-sm font-medium">{whoami?.whoami.fullName}</p>
            <p className="text-xs opacity-70 text-ellipsis w-full">
              {whoami?.whoami.email}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex flex-col items-center justify-center min-w-5">
                <Ellipsis />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-primary">
              <DropdownMenuItem>
                <div
                  className="flex items-center gap-2 bg-primary text-white cursor-pointer hover:opacity-80"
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
  )
}
