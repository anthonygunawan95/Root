import { Card } from '@/pages/Home/Card'
import { formatThousandSeparator } from '@/utils/function'
import ArrowUp from '@/assets/icons/arrow-up.svg'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@setia/ui'
import { CartesianGrid, XAxis, YAxis, Bar, BarChart } from 'recharts'

export const DashboardOverallView = () => {
  const newSubscribers = {
    increase: 28,
    value: 10234,
  }

  const newLikes = {
    increase: 30,
    value: 789234,
  }

  const newViews = {
    increase: 10,
    value: 100234,
  }

  const data = [
    {
      label: 'Mon',
      value: 100,
    },
    {
      label: 'Tue',
      value: 300,
    },
    {
      label: 'Wed',
      value: 200,
    },

    {
      label: 'Thu',
      value: 250,
    },
    {
      label: 'Fri',
      value: 500,
    },
    {
      label: 'Sat',
      value: 700,
    },
    {
      label: 'Sun',
      value: 600,
    },
  ]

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
                {newSubscribers.increase}% increase
              </p>
            </div>
            <p className="text-3xl text-primary-300 font-bold mt-3 mb-1">
              +{formatThousandSeparator(newSubscribers.value)}
            </p>
            <div className="flex flex-col">
              <p className="text-sm">Total of new </p>
              <p className="text-sm">subscribers</p>
            </div>
          </div>

          <div className="w-full flex flex-col gap-0">
            <div className="bg-primary rounded-full py-1 w-full text-white flex justify-center items-center gap-2">
              <img src={'/arrow-up.svg'} alt="arrow-up" />{' '}
              <p className="text-sm">{newLikes.increase}% increase</p>
            </div>
            <p className="text-3xl text-primary-300 font-bold mt-3 mb-1">
              +{formatThousandSeparator(newLikes.value)}
            </p>
            <div className="flex flex-col">
              <p className="text-sm">Total of likes </p>
              <p className="text-sm">made</p>
            </div>
          </div>

          <div className="w-full flex flex-col gap-0">
            <div className="bg-primary rounded-full py-1 w-full text-white flex justify-center items-center gap-2">
              <img src={'/arrow-up.svg'} alt="arrow-up" />{' '}
              <p className="text-sm">{newViews.increase}% increase</p>
            </div>
            <p className="text-3xl text-primary-300 font-bold mt-3 mb-1">
              +{formatThousandSeparator(newViews.value)}
            </p>
            <div className="flex flex-col">
              <p className="text-sm">Total of views of </p>
              <p className="text-sm">platform</p>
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
                data={data}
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
