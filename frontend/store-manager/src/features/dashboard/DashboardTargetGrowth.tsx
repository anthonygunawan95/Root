import { Card } from '@/pages/Home/Card'
import { formatThousandSeparator } from '@/utils/function'

export const DashboardTargetGrowth = () => {
  return (
    <Card className="gap-6">
      <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
        Target Growth
      </div>
      <div className="flex flex-col gap-0">
        <p className="text-3xl">{formatThousandSeparator(70000)}</p>
        <p className="text-sm">new subscriber amount</p>
      </div>
      <Card className="bg-white py-2 gap-1">
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-1 items-center">
            <img src={'/plus.svg'} alt="plus" />
            <p className="">Earned</p>
          </div>
          <p>{formatThousandSeparator(50000)}</p>
        </div>
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-1 items-center">
            <img src={'/minus.svg'} alt="minus" />
            <p className="">Need</p>
          </div>
          <p>{formatThousandSeparator(20000)}</p>
        </div>
      </Card>
    </Card>
  )
}
