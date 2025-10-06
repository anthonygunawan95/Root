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
      value: 'PROCESSED',
    },
    {
      label: 'Completed',
      value: 'DONE',
    },
    {
      label: 'Failed',
      value: 'CANCELLED',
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
