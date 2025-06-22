import StatusFilter from '@/components/StatusFilter'
import { useEarningsState } from '../hooks/useEarningsState'

export const ProjectEarningsTimeframe = () => {
  const { selectedTimeframe, setSelectedTimeframe } = useEarningsState()

  const timeframes = [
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
  ]

  return (
    <div className="flex items-center">
      <StatusFilter
        statuses={timeframes}
        selectedStatus={selectedTimeframe}
        handleStatusChange={setSelectedTimeframe}
        data={[]}
      />
    </div>
  )
}
