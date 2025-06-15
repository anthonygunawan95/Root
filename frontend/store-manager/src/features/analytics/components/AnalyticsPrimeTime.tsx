import { useMemo } from 'react'
import { useAnalyticsState } from '../hooks/useAnalyticsState'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@setia/ui'
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'

export const AnalyticsPrimeTime = () => {
  const { storeViews } = useAnalyticsState()

  const data = useMemo(() => {
    if (!storeViews) return []

    // Initialize all hours with 0 count
    const hourCounts: Record<string, number> = {}
    for (let i = 0; i < 24; i++) {
      const formattedHour = new Date(2000, 0, 1, i).toLocaleTimeString(
        'en-US',
        {
          hour: 'numeric',
          hour12: true,
        }
      )
      hourCounts[formattedHour] = 0
    }

    // Group store views by hour and count them
    storeViews.forEach((view) => {
      if (!view.viewedAt) return

      const hour = new Date(view.viewedAt).getHours()
      const formattedHour = new Date(2000, 0, 1, hour).toLocaleTimeString(
        'en-US',
        {
          hour: 'numeric',
          hour12: true,
        }
      )

      hourCounts[formattedHour] = (hourCounts[formattedHour] || 0) + 1
    })

    // Convert to array format and sort by hour
    return Object.entries(hourCounts)
      .map(([hour, count]) => ({
        hour,
        count,
      }))
      .sort((a, b) => {
        // Convert hours back to 24-hour format for sorting
        const hourA = new Date(`2000-01-01 ${a.hour}`).getHours()
        const hourB = new Date(`2000-01-01 ${b.hour}`).getHours()
        return hourA - hourB
      })
  }, [storeViews])

  console.log('data:', data)

  return (
    <div className="self-stretch p-4 bg-gray-100 rounded-3xl inline-flex flex-col justify-start items-start gap-6 overflow-hidden">
      <div className="self-stretch inline-flex justify-between items-start">
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Prime Time
        </div>
        <div className="inline-flex flex-col justify-start items-end gap-0.5 overflow-hidden">
          <div className="text-right justify-start text-zinc-800 text-xs font-normal font-['Inter'] leading-tight">
            Your prime time
          </div>
          <div className="justify-start text-zinc-800 text-sm font-bold font-['Inter'] leading-tight">
            {
              data.reduce((max, curr) => (curr.count > max.count ? curr : max))
                .hour
            }
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 w-full">
        <ChartContainer config={{}} className="min-h-[200px] w-full">
          <LineChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <YAxis />
            <XAxis
              dataKey="hour"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value}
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
  )
}
