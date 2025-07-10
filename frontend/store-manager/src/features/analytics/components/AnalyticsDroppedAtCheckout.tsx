import { useMemo } from 'react'
import { useAnalyticsState } from '../hooks/useAnalyticsState'
import { useEarningsState } from '@/features/earnings/hooks/useEarningsState'
import { classNames } from '@setia/ui'

export const AnalyticsDroppedAtCheckout = () => {
  const { productViews } = useAnalyticsState()
  const { orders } = useEarningsState()

  const totalAddedToCart = useMemo(() => {
    return productViews.reduce((acc, curr) => acc + curr.totalPurchases, 0)
  }, [productViews])

  const totalPurchases = orders.length

  const abandonmentRate = useMemo(() => {
    if (totalPurchases === 0) return 0

    return (totalAddedToCart - totalPurchases) / totalAddedToCart
  }, [totalAddedToCart, totalPurchases])

  return (
    <div className="self-stretch h-full p-4 bg-gray-100 rounded-3xl inline-flex flex-col justify-between items-start overflow-hidden">
      <div className="self-stretch justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
        Dropped at Checkout
      </div>
      <div className="self-stretch flex flex-col justify-center items-start gap-0.5">
        <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
          abandonment
        </div>
        <div
          className={classNames(
            'text-right justify-start text-green-700 text-4xl font-bold font-["Inter"] leading-10',
            abandonmentRate > 50
              ? 'text-red-500'
              : abandonmentRate > 25
              ? 'text-orange-500'
              : 'text-green-700'
          )}
        >
          {abandonmentRate}%
        </div>
      </div>
    </div>
  )
}
