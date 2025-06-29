import { Card } from '@/pages/Home/Card'
import { formatThousandSeparator } from '@/utils/function'

export const DashboardMostPopular = () => {
  const data = {
    avatarUrl: '/placeholder-avatar.png',
    name: 'John Doe',
    views: 1000923,
    likes: 209023,
    comments: 10,
    shares: 10,
    createdAt: '2021-01-01',
  }
  return (
    <Card className="gap-6">
      <div className="w-full flex items-center justify-between">
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Most Popular
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 w-full">
        <img src={'/chevron-left.svg'} />
        <img src={data.avatarUrl} />

        <img src={'/chevron-right.svg'} />
      </div>
      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="flex flex-col gap-0">
          <p className="text-sm font-bold">
            {formatThousandSeparator(data.views)}
          </p>
          <p className="text-sm">Views</p>
        </div>
        <div className="flex flex-col gap-0">
          <p className="text-sm font-bold">
            {formatThousandSeparator(data.likes)}
          </p>
          <p className="text-sm">Likes</p>
        </div>
      </div>
    </Card>
  )
}
