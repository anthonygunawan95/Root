import { Card } from '@/pages/Home/Card'

export const DashboardRootRanks = () => {
  return (
    <Card className="h-full gap-6">
      <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
        Root Ranks
      </div>
      <div className="flex justify-end items-end gap-4 w-full h-full">
        <Card className="h-[80px] w-full flex flex-col items-center justify-end bg-white rounded-b-lg">
          <p>#10</p>
        </Card>
        <Card className="relative h-[160px] w-full flex flex-col items-center justify-end bg-primary-300 rounded-b-lg rounded-t-full">
          <img
            src={'/placeholder-avatar-2.png'}
            className="w-full absolute top-0"
          />
          <p className="text-white">#9</p>
        </Card>
        <Card className="h-[230px] w-full flex flex-col items-center justify-end bg-white rounded-b-lg">
          <p>#8</p>
        </Card>
      </div>
    </Card>
  )
}
