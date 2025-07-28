import { Card } from '@/pages/Home/Card'
import { formatThousandSeparator } from '@/utils/function'
import ArrowUp from '@/assets/icons/arrow-up.svg'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@setia/ui'
import { CartesianGrid, XAxis, YAxis, Bar, BarChart } from 'recharts'
import { useAnalytics } from '@/hooks/analytics/useAnalytics'
import { useEffect, useMemo } from 'react'
import { usePayments } from '../earnings/hooks/usePayments'

export const DashboardOverallView = () => {
  const { getStoreViews, loading, data: storeViewsData } = useAnalytics()
  const { getPaymentOrders, paymentOrdersData } = usePayments()

  // store views
  useEffect(() => {
    getStoreViews(7)
    getPaymentOrders(7)
  }, [])
  const filteredStoreViews = useMemo(
    () => storeViewsData?.storeViews?.filter((view) => view?.country !== ''),
    [storeViewsData]
  )
  const totalVisitors = useMemo(() => {
    const value = filteredStoreViews?.length || 0
    const increase = 28
    return {
      value,
      increase,
    }
  }, [filteredStoreViews])

  const totalTransactions = useMemo(() => {
    const value = paymentOrdersData?.orders?.length || 0
    const increase = 30
    return {
      value,
      increase,
    }
  }, [filteredStoreViews])

  const conversionRate = useMemo(() => {
    const value = (totalTransactions.value / totalVisitors.value) * 100
    const increase = 10
    return {
      value,
      increase,
    }
  }, [totalTransactions, totalVisitors])

  const viewsBreakdownByDay = useMemo(() => {
    // Initialize counts for each day of the week
    const dayCounts = {
      Mon: 0,
      Tue: 0,
      Wed: 0,
      Thu: 0,
      Fri: 0,
      Sat: 0,
      Sun: 0,
    }

    // Count views for each day
    filteredStoreViews?.forEach((view) => {
      const date = new Date(view?.viewedAt)
      const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' })

      if (dayOfWeek in dayCounts) {
        dayCounts[dayOfWeek as keyof typeof dayCounts]++
      }
    })

    // Convert to array format for the chart
    return Object.entries(dayCounts).map(([label, value]) => ({
      label,
      value,
    }))
  }, [filteredStoreViews])

  return (
    <Card className="gap-6 flex flex-col justify-between">
      <div className="w-full flex flex-col gap-6">
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Overall View
        </div>
        <div className="grid grid-cols-3 gap-6 w-full">
          <div className="w-full flex flex-col gap-0">
            <div className="bg-primary rounded-full py-1 w-full text-white flex justify-center items-center gap-2">
              <img src={'/arrow-up.svg'} alt="arrow-up" />
              <p className="whitespace-nowrap text-sm">
                {totalVisitors.increase}% increase
              </p>
            </div>
            <p className="text-3xl text-primary-300 font-bold mt-3 mb-1">
              +{formatThousandSeparator(totalVisitors.value)}
            </p>
            <div className="flex flex-col">
              <p className="text-sm">Total visitors</p>
            </div>
          </div>

          <div className="w-full flex flex-col gap-0">
            <div className="bg-primary rounded-full py-1 w-full text-white flex justify-center items-center gap-2">
              <img src={'/arrow-up.svg'} alt="arrow-up" />{' '}
              <p className="text-sm">{totalTransactions.increase}% increase</p>
            </div>
            <p className="text-3xl text-primary-300 font-bold mt-3 mb-1">
              +{formatThousandSeparator(totalTransactions.value)}
            </p>
            <div className="flex flex-col">
              <p className="text-sm">Total transactions </p>
            </div>
          </div>

          <div className="w-full flex flex-col gap-0">
            <div className="bg-primary rounded-full py-1 w-full text-white flex justify-center items-center gap-2">
              <img src={'/arrow-up.svg'} alt="arrow-up" />{' '}
              <p className="text-sm">{conversionRate.increase}% increase</p>
            </div>
            <p className="text-3xl text-primary-300 font-bold mt-3 mb-1">
              {conversionRate.value.toFixed(2)}%
            </p>
            <div className="flex flex-col">
              <p className="text-sm">Conversion rate</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col gap-0">
        <div className="w-full flex flex-col gap-0 mt-8">
          <p className="font-bold">
            {' '}
            Breakdown of views <span className="font-normal">(per day)</span>
          </p>
        </div>

        <div className="self-stretch flex-1 flex flex-col justify-start items-start gap-3">
          <div className="self-stretch flex-1 inline-flex justify-start items-start gap-2">
            <ChartContainer config={{}} className="min-h-[150px] w-full">
              <BarChart
                accessibilityLayer
                data={viewsBreakdownByDay}
                width={400}
                height={350}
                margin={{ top: 5, right: 30, left: 20, bottom: 0 }}
              >
                <CartesianGrid vertical={false} />
                <YAxis hide />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  interval={0}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="value"
                  fill="var(--chart-1)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </div>
        </div>
      </div>
    </Card>
  )
}
