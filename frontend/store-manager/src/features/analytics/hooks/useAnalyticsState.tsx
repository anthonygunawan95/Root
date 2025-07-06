import { ProductViewFragment, StoreView } from '@/queries/generated/graphql'
import { atom, useAtom } from 'jotai'

// daily visitors
const dailyVisitorsAtomChartData = atom<any[]>([])
const selectedTimeframeAtom = atom<string>('7')
const selectedViewAtom = atom<string>('overview')
const topTrafficSourcesAtom = atom<any[]>([])
const storeViewsAtom = atom<StoreView[]>([])

// most viewed products
const productViewsAtom = atom<ProductViewFragment[]>([])

export const useAnalyticsState = () => {
  const [dailyVisitors, setDailyVisitors] = useAtom(dailyVisitorsAtomChartData)
  const [selectedTimeframe, setSelectedTimeframe] = useAtom(
    selectedTimeframeAtom
  )
  const [selectedView, setSelectedView] = useAtom(selectedViewAtom)
  const [topTrafficSources, setTopTrafficSources] = useAtom(
    topTrafficSourcesAtom
  )
  const [storeViews, setStoreViews] = useAtom(storeViewsAtom)

  // most viewed products
  const [productViews, setProductViews] = useAtom(productViewsAtom)

  return {
    dailyVisitors,
    selectedTimeframe,
    selectedView,
    setDailyVisitors,
    setSelectedTimeframe,
    setSelectedView,
    topTrafficSources,
    setTopTrafficSources,
    productViews,
    setProductViews,
    storeViews,
    setStoreViews,
  }
}
