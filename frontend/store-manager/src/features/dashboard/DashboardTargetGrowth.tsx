import { Card } from '@/pages/Home/Card'
import { formatThousandSeparator } from '@/utils/function'
import { useEffect, useMemo } from 'react'
import { usePayments } from '../earnings/hooks/usePayments'
import { formatIDR } from '@setia/ui'

export const DashboardTargetGrowth = () => {
  const { getPaymentOrders, paymentOrdersData } = usePayments()

  useEffect(() => {
    getPaymentOrders(30)
  }, [])

  const totalIncome = useMemo(() => {
    if (paymentOrdersData?.orders?.length === 0) return 0

    const completedOrders = paymentOrdersData?.orders?.filter(
      (order) => order.paymentStatus === 'completed'
    )

    return completedOrders?.reduce((acc, curr) => acc + curr.amount, 0)
  }, [paymentOrdersData])

  return (
    <Card className="gap-6 flex flex-col justify-between">
      <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
        Total Income
      </div>
      <div className="flex flex-col gap-0">
        <p className="text-4xl text-primary-300 font-bold">
          {formatIDR(totalIncome || 0)}
        </p>
        <p className="text-base">for this month</p>
      </div>
    </Card>
  )
}
