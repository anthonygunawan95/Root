import { useMemo } from 'react'
import { useAnalyticsState } from '../hooks/useAnalyticsState'
import { formatIDR } from '@setia/ui'

export const AnalyticsTotalIncome = () => {
  const { productViews } = useAnalyticsState()

  const totalIncome = useMemo(() => {
    return productViews.reduce((acc, curr) => acc + curr.revenue, 0)
  }, [productViews])

  return (
    <div className="h-full self-stretch p-4 bg-gray-100 rounded-3xl inline-flex flex-col justify-between items-start overflow-hidden">
      <div className="self-stretch flex flex-col justify-start items-start gap-2">
        <div className="self-stretch justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Total Income
        </div>
        <div className="inline-flex justify-end items-center gap-1">
          <div className="w-5 h-5 relative overflow-hidden">
            <div className="w-4 h-2.5 left-[1.04px] top-[5.21px] absolute bg-green-700" />
          </div>
          <div className="text-right justify-start text-zinc-800 text-xs font-normal font-['Inter'] leading-tight">
            Up 7% from last week
          </div>
        </div>
      </div>
      <div className="self-stretch flex flex-col justify-center items-start gap-0.5">
        <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
          total earnings
        </div>
        <div className="text-right justify-start text-green-700 text-4xl font-bold font-['Inter'] leading-10">
          {formatIDR(totalIncome)}
        </div>
      </div>
    </div>
  )
}
