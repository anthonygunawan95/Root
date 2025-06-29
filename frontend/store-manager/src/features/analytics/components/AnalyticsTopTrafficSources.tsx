import { useAnalyticsState } from '../hooks/useAnalyticsState'
import {
  capitalize,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@setia/ui'
import { useMemo } from 'react'
import { PieChart, Pie } from 'recharts'

export const AnalyticsTopTrafficSources = () => {
  const { topTrafficSources } = useAnalyticsState()
  // const topTrafficSources = [
  //   { source: 'Google', count: 100 },
  //   { source: 'Facebook', count: 50 },
  //   { source: 'Twitter', count: 30 },
  //   { source: 'Instagram', count: 20 },
  //   { source: 'Other', count: 10 },
  // ]

  const generateChartDataAndConfig = (
    trafficSources: { source: string; count: number }[]
  ) => {
    // Sort traffic sources by count in descending order
    const sortedSources = [...trafficSources].sort((a, b) => b.count - a.count)

    // Generate chart data
    const chartData = sortedSources
      .slice(0, 4)
      .map(({ source, count }, index) => ({
        browser: capitalize(source.toLowerCase().replace('$', '')),
        visitors: count,
        fill: `var(--chart-${index})`,
      }))

    // Add "other" category if there are more than 4 sources
    if (sortedSources.length > 4) {
      const otherCount = sortedSources
        .slice(4)
        .reduce((sum, { count }) => sum + count, 0)

      chartData.push({
        browser: 'other',
        visitors: otherCount,
        fill: 'var(--chart-5)',
      })
    }

    // Generate chart config
    const chartConfig: Record<string, { label: string; color: string }> = {
      visitors: {
        label: 'Visitors',
        color: '',
      },
      ...sortedSources.slice(0, 4).reduce((acc, { source }, index) => {
        const key = source.toLowerCase()
        acc[key] = {
          label: source,
          color: `var(--chart-${index})`,
        }
        return acc
      }, {} as Record<string, { label: string; color: string }>),
      other: {
        label: 'Other',
        color: 'var(--chart-5)',
      },
    }

    return { chartData, chartConfig }
  }

  const { chartData, chartConfig } = useMemo(() => {
    return generateChartDataAndConfig(topTrafficSources)
  }, [topTrafficSources])

  console.log('chartData', chartData)
  console.log('chartConfig', chartConfig)

  // Calculate total visitors for percentage calculation
  const totalVisitors = chartData.reduce((sum, d) => sum + d.visitors, 0)

  // Prepare legend data
  const legendData = chartData.map((d, idx) => ({
    label: chartConfig[d.browser]?.label || d.browser,
    color: d.fill,
    percent: totalVisitors
      ? ((d.visitors / totalVisitors) * 100).toFixed(2)
      : '0.00',
    key: d.browser,
    count: d.visitors,
  }))

  return (
    <div className="self-stretch p-4 relative bg-gray-100 rounded-3xl inline-flex flex-col justify-start items-center gap-6 overflow-hidden">
      <div className="self-stretch inline-flex justify-start items-start gap-3">
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Top Traffic Sources
        </div>
      </div>
      <div className="w-full flex flex-row justify-center items-center relative">
        {/* Legend */}
        <div className="flex flex-col gap-4 justify-center min-w-[180px] absolute left-0 top-0">
          {legendData.slice(0, 3).map((item) => (
            <div key={item.key} className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-zinc-800 text-sm font-medium">
                  {item.label === 'other'
                    ? 'Other'
                    : item.label.charAt(0).toUpperCase() + item.label.slice(1)}
                </span>
              </div>
              <span className=" text-zinc-800 text-sm font-bold">
                {item.count} ({parseFloat(item.percent)}%)
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4 justify-end min-w-[180px] absolute right-0 top-0">
          {legendData.slice(3, legendData.length).map((item) => (
            <div key={item.key} className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-zinc-800 text-sm font-medium">
                  {item.label === 'other'
                    ? 'Other'
                    : item.label.charAt(0).toUpperCase() + item.label.slice(1)}
                </span>
              </div>
              <span className=" text-zinc-800 text-sm font-bold">
                {item.count} ({parseFloat(item.percent)}%)
              </span>
            </div>
          ))}
        </div>
        {/* Chart */}
        <div className="w-[300px] relative">
          <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <PieChart accessibilityLayer className="w-full h-full">
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="visitors"
                nameKey="browser"
                stroke="0"
              />
            </PieChart>
          </ChartContainer>
        </div>
      </div>
    </div>
  )
}
