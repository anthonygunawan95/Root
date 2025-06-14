import { Bar, BarChart as RechartsBarChart } from 'recharts'

import { ChartContainer, ChartTooltipContent } from './Chart'

export function BarChart({ data, dataKey }: { data: any[]; dataKey: string }) {
  return (
    <ChartContainer
      config={{
        bar: {
          color: 'var(--chart-1)',
        },
      }}
    >
      <RechartsBarChart data={data}>
        <Bar dataKey={dataKey} />
        {/* <ChartTooltip content={<ChartTooltipContent />} /> */}
      </RechartsBarChart>
    </ChartContainer>
  )
}
