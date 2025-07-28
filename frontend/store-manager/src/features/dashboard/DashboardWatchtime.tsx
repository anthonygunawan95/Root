import { Card } from '@/pages/Home/Card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@setia/ui'
import { CartesianGrid, XAxis, YAxis, Line, LineChart } from 'recharts'
import { useStore } from '../store/hooks'
import { useStoreState } from '@/state/useStoreState'
import { useEffect, useMemo } from 'react'
import { ProductStatus } from '@/queries/generated/graphql'

export const DashboardWatchtime = () => {
  const { store } = useStore()

  const activeProducts = useMemo(() => {
    return store?.products?.filter(
      (product) => product.status === ProductStatus.Active
    )
  }, [store])

  const inactiveProducts = useMemo(() => {
    return store?.products?.filter(
      (product) => product.status === ProductStatus.Inactive
    )
  }, [store])

  return (
    <Card className="gap-6 flex flex-col justify-between">
      <div className="w-full flex items-center justify-between">
        <div className="justify-start text-zinc-800 text-xl font-['Inter'] leading-9 font-bold">
          Active Products
        </div>
      </div>

      <div className="self-stretch flex-1 flex flex-col justify-end items-start">
        <p className="text-4xl text-primary-300 font-bold">
          {activeProducts?.length}
        </p>
        <p className="text-base text-black">
          {inactiveProducts?.length} products inactive
        </p>
      </div>
    </Card>
  )
}
