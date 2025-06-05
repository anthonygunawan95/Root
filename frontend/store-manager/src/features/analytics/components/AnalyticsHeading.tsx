import PageHeading from '@/components/PageHeading'
import { DataTable } from '@setia/ui'
import { useMemo, useState } from 'react'
import { useAuthState } from '@/state'
import StatusFilter from '@/components/StatusFilter'

type Props = {}

export default function AnalyticsHeading() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('7days')
  const [selectedView, setSelectedView] = useState('overview')
  const { firstName } = useAuthState()

  const timeframes = [
    {
      label: 'Last 7 Days',
      value: '7days',
    },
    {
      label: 'Last 2 Weeks',
      value: '2weeks',
    },
    {
      label: 'Last 30 Days',
      value: '30days',
    },
    {
      label: 'Last Month',
      value: 'lastmonth',
    },
  ]

  const views = [
    {
      label: 'Overview',
      value: 'overview',
    },
    {
      label: 'Audience',
      value: 'audience',
    },
    {
      label: 'Monetization',
      value: 'monetization',
    },
  ]

  // status
  const [selectedStatus, setSelectedStatus] = useState('7')
  const statuses = [
    {
      label: 'Last 7 Days',
      value: '7',
    },
    {
      label: 'Last 2 Weeks',
      value: '14',
    },
    {
      label: 'Last 30 Days',
      value: '30',
    },
    {
      label: 'Last Month',
      value: '31',
    },
  ]

  return (
    <div className="p-6">
      <div className="text-black flex flex-col gap-8">
        <div className="flex justify-between items-start gap-16">
          <PageHeading
            title={`Hey ${firstName},`}
            subtitle="What tool are you using?"
          />
          <div className="px-4 py-3 bg-gray-200 rounded-3xl inline-flex items-start gap-3">
            {views.map(({ label, value }) => (
              <div
                key={value}
                onClick={() => setSelectedView(value)}
                className="flex justify-start items-center gap-3 cursor-pointer hover:opacity-80"
              >
                <div
                  className={`px-5 py-2.5 rounded-[39px] flex justify-start items-center gap-2 ${
                    selectedView === value ? 'bg-green-700' : 'bg-gray-300'
                  }`}
                >
                  {selectedView === value ? (
                    <div className="w-5 h-5 relative bg-green-700 rounded-[10px] outline outline-2 outline-offset-[-2px] outline-green-100 overflow-hidden">
                      <div className="w-2 h-2 left-[6px] top-[6px] absolute bg-green-100 rounded-full" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 relative rounded-[10px] border-2 border-gray-500" />
                  )}
                  <div
                    className={`text-center justify-start uppercase ${
                      selectedView === value
                        ? 'text-green-100'
                        : 'text-gray-500'
                    } text-sm font-semibold leading-normal`}
                  >
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center">
          <StatusFilter
            statuses={statuses}
            selectedStatus={selectedStatus}
            handleStatusChange={setSelectedStatus}
            data={[]}
          />
        </div>
      </div>
    </div>
  )
}
