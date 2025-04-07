import { ArrowUp, Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useWhoami } from "@/hooks/auth/useWhoami";

const tabs = [
  { label: "Overal View" },
  { label: "My Profile" },
  { label: "My Products" },
  { label: "Paid Q&A" },
  { label: "Meeting Schedule" },
  { label: "Fundraising" },
  { label: "Add More Tool" },
  { label: "Tips" },
]

const TabButton = ({ label, active = false, icon = null }: { label: string, active?: boolean, icon?: React.ReactNode }) => {
  return (
    <button
      className={`px-4 py-0 h-10 rounded-full text-xs font-medium flex items-center gap-1
        ${active ? "bg-[#1b381e] text-white" : "bg-[#ededed] text-[#5f6980] hover:bg-[#d9d9d9]"}`}
    >
      {icon && icon}
      {label.toUpperCase()}
    </button>
  )
}

const StatCard = ({ value, label, percentage }: { value: string, label: string, percentage: string }) => {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <div className="bg-[#1b381e] text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
          <ArrowUp size={12} />
          {percentage} increase
        </div>
      </div>
      <h4 className="text-2xl font-bold mb-1">{value}</h4>
      <p className="text-sm text-[#5f6980]">{label}</p>
    </div>
  )
}

export const Homepage = () => {
  const { data, loading, error } = useWhoami();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="p-8">
      <div className="mb-8 flex gap-2">
        <div>
          <h1 className="text-2xl font-bold mb-1">Hey there Putri!</h1>
          <h2 className="text-3xl font-bold mb-6">Which tool are you working on?</h2>
        </div>

        <div className="bg-[#f9f9f9] p-2 rounded-xl flex">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab, index) => (
              <TabButton key={index} label={tab.label} active={tab.label === "Overal View"} icon={<Check size={16} />} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Overall View */}
        <div className="col-span-12 md:col-span-8 bg-[#f9f9f9] p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-4">Overall View</h3>

          <div className="flex items-center mb-4">
            <button className="flex items-center gap-2 border border-[#d0d5dd] rounded-md px-3 py-2 text-sm">
              Data from Feb 01 - Feb 28 2025
              <ChevronDown size={16} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <StatCard value="+10.234" label="Total of new subscribers" percentage="28%" />
            <StatCard value="+789.234" label="Total of likes made" percentage="30%" />
            <StatCard value="+100.234" label="Total of views of platform" percentage="76%" />
          </div>

          <div className="relative h-full">
            <h4 className="text-sm font-medium mb-3">Breakdown of views (per day)</h4>
            <div className="bg-[#ededed] rounded-lg h-96">              
              <div className="flex justify-between h-full px-4">
                {[30, 45, 20, 80, 25, 50, 35].map((height, index) => (
                  <div key={index} className="w-12 flex items-end">
                    <div className="w-full bg-[#406744] rounded-t-md" style={{ height: `${height}%` }}></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-4 space-y-6">
          <div className="bg-[#f9f9f9] p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Target Growth</h3>

            <div className="flex items-center mb-4">
              <button className="flex items-center gap-2 border border-[#d0d5dd] rounded-md px-3 py-2 text-sm w-full">
                New Subscriber
                <ChevronDown size={16} className="ml-auto" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-[#5f6980] mb-1">Amount:</p>
              <h4 className="text-3xl font-bold">70.000</h4>
              <p className="text-sm text-[#5f6980]">new subscriber</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[#406744] font-bold">+</span>
                  <span className="text-sm">Earned:</span>
                </div>
                <span className="font-medium">50.000</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[#5f6980] font-bold">−</span>
                  <span className="text-sm">Need:</span>
                </div>
                <span className="font-medium">20.000</span>
              </div>
            </div>
          </div>

          <div className="bg-[#f9f9f9] p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Watchtime (H)</h3>
            <div className="h-32 relative">
              <svg viewBox="0 0 200 100" className="w-full h-full">
                <path
                  d="M0,50 C20,30 40,70 60,50 C80,30 100,70 120,50 C140,30 160,70 180,10 C200,-10 220,30 240,50"
                  fill="none"
                  stroke="#8bc386"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div className="flex justify-between text-xs text-[#5f6980] mt-2">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>

          <div className="bg-[#f9f9f9] p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Most Popular</h3>
            <div className="flex justify-between items-center">
              <ChevronLeft />
              <div className="relative">
                <div className="w-24 h-24 rounded-full overflow-hidden">
                  <img
                    src="/placeholder.svg?height=96&width=96"
                    alt="Popular content"
                    width={96}
                    height={96}
                    className="object-cover"
                  />
                </div>
              </div>
              <ChevronRight />
            </div>
            <div className="flex justify-around mt-4">
              <div className="text-center">
                <p className="font-bold">1.009.023</p>
                <p className="text-sm text-[#5f6980]">Views</p>
              </div>
              <div className="text-center">
                <p className="font-bold">209.023</p>
                <p className="text-sm text-[#5f6980]">Likes</p>
              </div>
            </div>
          </div>

          <div className="bg-[#f9f9f9] p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Root Ranks</h3>
            <div className="flex justify-between mb-4">
              <button className="flex items-center gap-2 border border-[#d0d5dd] rounded-md px-3 py-2 text-sm">
                Indonesia
                <ChevronDown size={16} />
              </button>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#406744] flex items-center justify-center text-white">
                  <span>#10</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#406744] flex items-center justify-center text-white">
                  <span>#9</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#406744] flex items-center justify-center text-white">
                  <span>#8</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
