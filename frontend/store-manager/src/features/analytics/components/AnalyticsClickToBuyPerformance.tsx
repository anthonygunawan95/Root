import { useMemo } from 'react'
import { useAnalyticsState } from '../hooks/useAnalyticsState'
import { usePayments } from '@/features/earnings/hooks/usePayments'
import { useEarningsState } from '@/features/earnings/hooks/useEarningsState'

export const AnalyticsClickToBuyPerformance = () => {
  const { productViews, storeViews } = useAnalyticsState()
  const { orders } = useEarningsState()

  const totalVisitors = useMemo(() => {
    return productViews.reduce((acc, curr) => acc + curr.views, 0)
  }, [productViews])

  const totalClicks = useMemo(() => {
    return productViews.reduce((acc, curr) => acc + curr.clicks, 0)
  }, [productViews])

  const totalAddedToCart = useMemo(() => {
    return productViews.reduce((acc, curr) => acc + curr.totalPurchases, 0)
  }, [productViews])

  const totalPurchases = orders.length

  return (
    <div className="self-stretch h-full w-full p-4 bg-gray-100 rounded-3xl inline-flex flex-col gap-6 items-start overflow-hidden">
      <div className="self-stretch justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
        Click-to-Buy Performance
      </div>
      <div className="flex flex-col gap-4 w-full">
        <div className="inline-flex flex-col justify-start items-start gap-2 overflow-hidden w-full">
          <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
            Visitors
          </div>
          <div
            className="self-stretch bg-green-800 rounded-xl h-8"
            style={{
              width: totalVisitors === 0 ? 0 : '100%',
            }}
          />
          <div className="justify-start text-zinc-800 text-lg font-bold font-['Inter']">
            {totalVisitors}
          </div>
        </div>
        <div className="inline-flex flex-col justify-start items-start gap-2 overflow-hidden">
          <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
            Viewers
          </div>
          <div
            className=" self-stretch bg-green-700 rounded-xl h-8"
            style={{
              width:
                totalVisitors === 0
                  ? 0
                  : `${(totalClicks / totalVisitors) * 100}%`,
            }}
          />
          <div className="justify-start text-zinc-800 text-lg font-bold font-['Inter'] ">
            {totalClicks}
          </div>
        </div>
        <div className="inline-flex flex-col justify-start items-start gap-2 overflow-hidden">
          <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
            Added to cart
          </div>
          <div
            className="h-8 bg-green-400 rounded-xl"
            style={{
              width: `${(totalAddedToCart / totalVisitors) * 100}%`,
            }}
          />
          <div className="justify-start text-zinc-800 text-lg font-bold font-['Inter'] ">
            {totalAddedToCart}
          </div>
        </div>
        <div className="inline-flex flex-col justify-start items-start gap-2 overflow-hidden">
          <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
            Purchases
          </div>
          <div
            className="h-8 bg-green-400 rounded-xl"
            style={{
              width: `${(totalPurchases / totalVisitors) * 100}%`,
            }}
          />
          <div className="justify-start text-zinc-800 text-lg font-bold font-['Inter'] ">
            {totalPurchases}
          </div>
        </div>
      </div>
    </div>
  )
}
