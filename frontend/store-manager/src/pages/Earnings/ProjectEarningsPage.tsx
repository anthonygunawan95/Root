import MetricWidget from '@/components/MetricWidget'
import PageHeading from '@/components/PageHeading'
import { useAuthState } from '@/state'
import { formatThousandSeparator } from '@/utils/function'
import { format } from 'date-fns'
import { useEffect, useMemo } from 'react'
import { TotalEarningsBreakdownChart } from '../../features/earnings/components/TotalEarningsBreakdownChart'
import { ProjectEarningsTimeframe } from '@/features/earnings/components/ProjectEarningsTimeframe'
import { EarningsHistory } from '@/features/earnings/components/EarningsHistory'
import { usePayments } from '@/features/earnings/hooks/usePayments'
import { useEarningsState } from '@/features/earnings/hooks/useEarningsState'

export const ProjectEarningsPage = () => {
  const { firstName } = useAuthState()

  const {
    getPaymentOrders,
    getPaymentWithdrawals,
    getBalance,
    getPaymentOrdersByDate,
  } = usePayments()
  const {
    orders,
    withdrawals,
    selectedTimeframe,
    balance,
    customDateRange,
    filterMode,
    orderStatus,
  } = useEarningsState()

  useEffect(() => {
    if (filterMode === 'preset') {
      console.log('asd', selectedTimeframe)
      getPaymentOrders(selectedTimeframe)
      getPaymentWithdrawals(selectedTimeframe)
    } else if (
      filterMode === 'custom' &&
      customDateRange?.from &&
      customDateRange?.to
    ) {
      getPaymentOrdersByDate({
        startDate: customDateRange.from,
        endDate: customDateRange.to,
      })
    }
    getBalance()
  }, [selectedTimeframe, customDateRange, filterMode])

  // const balance = useMemo(() => {
  //   return orders.reduce((acc, curr) => acc + curr.amount, 0) || 0
  // }, [orders])

  const supporters = useMemo(() => {
    const completedOrders = orders.filter(
      (order) => order.paymentStatus === 'completed'
    )

    return completedOrders.length || 0
  }, [orders])

  const disbursement = useMemo(() => {
    return withdrawals.reduce((acc, curr) => acc + curr.amount, 0) || 0
  }, [withdrawals])

  const lastPayout = useMemo(() => {
    // sort by createdAt descending
    const sortedWithdrawals = withdrawals?.sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    return sortedWithdrawals?.[0]?.createdAt || null
  }, [withdrawals])

  return (
    <div className="p-6 flex flex-col gap-6">
      <div className="text-black flex flex-col gap-8">
        <PageHeading
          title={`Hey ${firstName},`}
          subtitle="Here's how your fans are supporting you"
        />

        <div className="grid grid-cols-2 gap-6">
          <div className="grid grid-cols-2 gap-4">
            <MetricWidget
              label="Balance"
              withCurrency
              value={formatThousandSeparator(balance)}
            />
            <MetricWidget
              label="Supporters"
              value={formatThousandSeparator(supporters)}
            />
            <MetricWidget
              label="Disbursement"
              withCurrency
              value={formatThousandSeparator(disbursement)}
            />
            <MetricWidget
              label="Last Payout"
              value={
                lastPayout ? format(new Date(lastPayout), 'dd MMM yyyy') : 'N/A'
              }
            />
          </div>
          <TotalEarningsBreakdownChart />
        </div>
      </div>

      <ProjectEarningsTimeframe />
      <EarningsHistory />
    </div>
  )
}
