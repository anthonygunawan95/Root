import StatusFilter from '@/components/StatusFilter'
import { useEarningsState } from '../hooks/useEarningsState'

export const WalletEarningsStatus = () => {
  const { withdrawalStatus, setWithdrawalStatus } = useEarningsState()

  const statuses = [
    {
      label: 'All',
      value: 'all',
    },
    {
      label: 'Pending',
      value: 'pending',
    },
    {
      label: 'Completed',
      value: 'completed',
    },
    {
      label: 'Failed',
      value: 'failed',
    },
  ]

  return (
    <div className="flex items-center">
      <StatusFilter
        statuses={statuses}
        selectedStatus={withdrawalStatus}
        handleStatusChange={setWithdrawalStatus}
        data={[]}
      />
    </div>
  )
}
