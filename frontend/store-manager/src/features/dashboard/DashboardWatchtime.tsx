import { Card } from '@/pages/Home/Card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@setia/ui'
import { CartesianGrid, XAxis, YAxis, Line, LineChart } from 'recharts'

export const DashboardWatchtime = () => {
  const data = [
    {
      label: 'Mon',
      value: 10,
    },
    {
      label: 'Tue',
      value: 30,
    },
    {
      label: 'Wed',
      value: 15,
    },
    {
      label: 'Thu',
      value: 25,
    },
    {
      label: 'Fri',
      value: 50,
    },
    {
      label: 'Sat',
      value: 20,
    },
    {
      label: 'Sun',
      value: 50,
    },
  ]

  return (
    <Card className="gap-6">
      <div className="w-full flex items-center justify-between">
        <div className="justify-start text-zinc-800 text-xl font-['Inter'] leading-9">
          <span className="font-bold">Watchtime</span> (H)
        </div>
      </div>

      <div className="self-stretch flex-1 flex flex-col justify-start items-start gap-3">
        <div className="self-stretch flex-1 inline-flex justify-start items-start gap-2">
          <ChartContainer config={{}} className="min-h-[150px] w-full">
            <LineChart
              accessibilityLayer
              data={data}
              width={400}
              height={150}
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
              <Line
                dataKey="value"
                type="monotone"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </div>
      </div>
    </Card>
  )
}
