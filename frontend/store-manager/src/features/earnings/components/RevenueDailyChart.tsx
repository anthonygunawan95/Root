import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@setia/ui'
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import { useEarningsState } from '../hooks/useEarningsState'
import { useMemo } from 'react'
import { format } from 'date-fns'

export const RevenueDailyChart = () => {
  const { orders } = useEarningsState()

  const dailyRevenue = useMemo(() => {
    // Generate last 7 days dates
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      return format(date, 'yyyy-MM-dd')
    })

    // Group orders by date
    const groupedByDate = orders.reduce((acc, order) => {
      const date = format(new Date(order.createdAt), 'yyyy-MM-dd')
      if (!acc[date]) {
        acc[date] = 0
      }
      acc[date] += order.amount
      return acc
    }, {} as Record<string, number>)

    // Return all 7 days with 0 for dates without orders
    return last7Days.map((date) => ({
      date,
      amount: groupedByDate[date] || 0,
    }))
  }, [orders])

  return (
    <div className="self-stretch p-4 bg-gray-100 rounded-3xl inline-flex flex-col justify-start items-start gap-6 overflow-hidden w-full">
      <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
        Total Revenue
      </div>
      <div className="self-stretch flex-1 flex flex-col justify-start items-start gap-3">
        <div className="self-stretch flex-1 inline-flex justify-start items-start gap-2">
          <ChartContainer config={{}} className="max-h-[280px] w-full">
            <LineChart accessibilityLayer data={dailyRevenue}>
              <CartesianGrid vertical={false} />
              <YAxis />
              <XAxis
                dataKey="date"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => format(new Date(value), 'EEE')}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                dataKey="amount"
                type="monotone"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </div>
      </div>
    </div>
  )
}
