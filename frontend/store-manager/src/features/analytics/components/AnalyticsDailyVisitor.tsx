import { format } from 'date-fns'
import { useAnalyticsState } from '../hooks/useAnalyticsState'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@setia/ui'
import {
  Bar,
  CartesianGrid,
  XAxis,
  BarChart,
  Line,
  LineChart,
  YAxis,
} from 'recharts'
import { useMemo } from 'react'

export const AnalyticsDailyVisitor = () => {
  const { dailyVisitors, selectedTimeframe, selectedView } = useAnalyticsState()
  console.log('dailyVisitors:', dailyVisitors)
  const numVisitors = useMemo(() => {
    return dailyVisitors.reduce((acc, curr) => acc + curr.count, 0)
  }, [dailyVisitors])

  const formatNumber = (num: number) => {
    if (num > 1000) {
      return (num / 1000).toFixed(1) + 'k'
    }
    if (num > 1000000) {
      return (num / 1000000).toFixed(1) + 'm'
    }
    return num
  }

  return (
    <div className="self-stretch p-4 bg-gray-100 rounded-3xl inline-flex flex-col justify-start items-start gap-6 overflow-hidden">
      <div className="self-stretch inline-flex justify-between items-start">
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Daily Visitors
        </div>
        <div className="inline-flex flex-col justify-start items-end gap-0.5 overflow-hidden">
          <div className="inline-flex justify-end items-center gap-1">
            <div className="w-5 h-5 relative overflow-hidden">
              <div className="w-4 h-2.5 left-[1.04px] top-[5.21px] absolute bg-green-700" />
            </div>
            <div className="justify-start text-zinc-800 text-sm font-bold font-['Inter'] leading-tight">
              +{formatNumber(numVisitors)}{' '}
              {selectedTimeframe === '7'
                ? 'this week'
                : selectedTimeframe === '14'
                ? 'this 2 weeks'
                : 'this month'}
            </div>
          </div>
          {/* <div className="text-right justify-start text-zinc-800 text-xs font-normal font-['Inter'] leading-tight">
            Up 12% from last week
          </div> */}
        </div>
      </div>
      <div className="self-stretch flex-1 flex flex-col justify-start items-start gap-3">
        <div className="self-stretch flex-1 inline-flex justify-start items-start gap-2">
          <ChartContainer config={{}} className="min-h-[200px] w-full">
            <LineChart accessibilityLayer data={dailyVisitors}>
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
                dataKey="count"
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
