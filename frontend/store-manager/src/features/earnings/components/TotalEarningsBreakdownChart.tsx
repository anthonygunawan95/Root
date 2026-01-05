import { useAnalyticsState } from '@/features/analytics/hooks/useAnalyticsState'
import { useEarningsState } from '@/features/earnings/hooks/useEarningsState'
import { usePayments } from '@/features/earnings/hooks/usePayments'
import { ProductType } from '@/queries/generated/graphql'
import { formatThousandSeparator } from '@/utils/function'
import {
  capitalize,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@setia/ui'
import { useEffect, useMemo } from 'react'
import { PieChart, Pie } from 'recharts'

export const TotalEarningsBreakdownChart = () => {
  const { paymentOrdersData, getPaymentOrders, getPaymentWithdrawals } =
    usePayments()
  const { orders, selectedTimeframe } = useEarningsState()

  useEffect(() => {
    getPaymentOrders(Number(selectedTimeframe))
    getPaymentWithdrawals(Number(selectedTimeframe))
  }, [selectedTimeframe])

  //   const topOrderSources = [
  //     { type: ProductType.Content, amount: 1000000 },
  //     { type: ProductType.Calendar, amount: 2000000 },
  //     { type: ProductType.Qa, amount: 3000000 },
  //     { type: ProductType.Chat, amount: 4000000 },
  //     { type: ProductType.Fundraising, amount: 5000000 },
  //   ]

  const groupedOrders = useMemo(() => {
    if (!orders) return []

    const completedOrders = orders.filter(
      (order) => order.paymentStatus === 'completed'
    )

    const typeToAmount: Record<string, number> = {}
    for (const order of completedOrders) {
      const type = order.product?.type as ProductType
      if (!type) continue
      typeToAmount[type] = (typeToAmount[type] || 0) + (order.amount || 0)
    }
    return Object.entries(typeToAmount).map(([type, amount]) => ({
      type,
      amount,
    }))
  }, [orders])

  const generateChartDataAndConfig = (
    orders?: { type: string; amount: number }[]
  ) => {
    if (!orders) return { chartData: [], chartConfig: {} }

    // Sort traffic sources by count in descending order
    const sortedSources = [...orders].sort((a, b) => b.amount - a.amount)

    // Generate chart data
    const chartData = sortedSources
      .slice(0, 4)
      .map(({ type, amount }, index) => ({
        type: capitalize(type.toLowerCase().replace('$', '')),
        amount: amount,
        fill: `var(--chart-${index})`,
      }))

    // Add "other" category if there are more than 4 sources
    if (sortedSources.length > 4) {
      const otherCount = sortedSources
        .slice(4)
        .reduce((sum, { amount }) => sum + amount, 0)

      chartData.push({
        type: 'other',
        amount: otherCount,
        fill: 'var(--chart-5)',
      })
    }

    // Generate chart config
    const chartConfig: Record<string, { label: string; color: string }> = {
      visitors: {
        label: 'Visitors',
        color: '',
      },
      ...sortedSources.slice(0, 4).reduce((acc, { type }, index) => {
        const key = type.toLowerCase()
        acc[key] = {
          label: type,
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
    return generateChartDataAndConfig(groupedOrders)
  }, [groupedOrders])

  // Calculate total amount for percentage calculation
  const totalAmount = groupedOrders.reduce((sum, d) => sum + d.amount, 0)

  // Prepare legend data
  const legendData = groupedOrders.map((d, idx) => ({
    label: chartConfig[d.type]?.label || d.type,
    color: chartConfig[d.type]?.color || '',
    percent: totalAmount ? ((d.amount / totalAmount) * 100).toFixed(2) : '0.00',
    key: d.type,
    count: d.amount,
  }))
  return (
    <div className="self-stretch p-4 relative bg-gray-100 rounded-3xl inline-flex flex-col justify-start items-center gap-6 overflow-hidden">
      <div className="self-stretch inline-flex justify-start items-start gap-3">
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Total Earnings Breakdown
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
                {formatThousandSeparator(item.count)} (
                {parseFloat(item.percent)}%)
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
                {formatThousandSeparator(item.count)} (
                {parseFloat(item.percent)}%)
              </span>
            </div>
          ))}
        </div>
        {/* Chart */}
        <div className="w-[300px] relative">
          {/* @ts-ignore */}
          <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <PieChart accessibilityLayer className="w-full h-full">
              <Pie
                data={chartData}
                dataKey="amount"
                nameKey="type"
                stroke="0"
              />
            </PieChart>
          </ChartContainer>
        </div>
      </div>
    </div>
  )
}
