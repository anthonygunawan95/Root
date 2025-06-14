import { useMemo } from 'react'
import { useAnalyticsState } from '../hooks/useAnalyticsState'

export const AnalyticsClickToBuyPerformance = () => {
  const { productViews, storeViews } = useAnalyticsState()

  const totalClicks = useMemo(() => {
    return productViews.reduce((acc, curr) => acc + curr.views, 0)
  }, [productViews])

  const totalPurchases = useMemo(() => {
    return productViews.reduce((acc, curr) => acc + curr.clicks, 0)
  }, [productViews])

  const totalVisitors = useMemo(() => {
    return storeViews.length
  }, [storeViews])

  return (
    <div className="self-stretch h-full w-full p-4 bg-gray-100 rounded-3xl inline-flex flex-col justify-between items-start overflow-hidden">
      <div className="self-stretch justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
        Click-to-Buy Performance
      </div>
      <div className="self-stretch h-8 relative inline-flex justify-start items-center gap-2 mb-4">
        <div className="flex-1 self-stretch bg-green-800 rounded-xl" />
        <div className="w-28 self-stretch bg-green-700 rounded-xl" />
        <div className="w-12 h-8 bg-green-400 rounded-xl" />
        <div className="left-[148px] top-[5px] absolute text-center justify-start text-gray-200 text-sm font-semibold font-['Inter'] leading-normal">
          60%
        </div>
        <div className="left-[375px] top-[5px] absolute text-center justify-start text-gray-200 text-sm font-semibold font-['Inter'] leading-normal">
          30%
        </div>
        <div className="left-[466px] top-[5px] absolute text-center justify-start text-gray-200 text-sm font-semibold font-['Inter'] leading-normal">
          10%
        </div>
      </div>
      <div className="self-stretch inline-flex justify-start items-center gap-8">
        <div className="inline-flex flex-col justify-start items-start gap-1 overflow-hidden">
          <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
            Visitors
          </div>
          <div className="justify-start text-zinc-800 text-lg font-bold font-['Inter']">
            {totalVisitors}
          </div>
        </div>
        <div className="inline-flex flex-col justify-start items-start gap-1 overflow-hidden">
          <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
            Viewers
          </div>
          <div className="justify-start text-zinc-800 text-lg font-bold font-['Inter'] ">
            {totalClicks}
          </div>
        </div>
        <div className="inline-flex flex-col justify-start items-start gap-0 overflow-hidden">
          <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
            Purchases
          </div>
          <div className="justify-start text-zinc-800 text-lg font-bold font-['Inter'] ">
            {totalPurchases}
          </div>
        </div>
      </div>
    </div>
  )
}
