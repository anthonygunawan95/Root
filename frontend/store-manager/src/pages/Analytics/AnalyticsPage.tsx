import { useAnalytics } from '@/hooks/analytics/useAnalytics'
import { useAuthState, useGoogleState } from '@/state'
import { useEffect, useMemo } from 'react'
import { formatIDR } from '@setia/ui'
import AnalyticsHeading from '@/features/analytics/components/AnalyticsHeading'
import { AnalyticsDailyVisitor } from '@/features/analytics/components/AnalyticsDailyVisitor'
import { AnalyticsTopTrafficSources } from '@/features/analytics/components/AnalyticsTopTrafficSources'
import { AnalyticsClickToBuyPerformance } from '@/features/analytics/components/AnalyticsClickToBuyPerformance'
import { AnalyticsDroppedAtCheckout } from '@/features/analytics/components/AnalyticsDroppedAtCheckout'
import { AnalyticsTotalIncome } from '@/features/analytics/components/AnalyticsTotalIncome'
import { AnalyticsMostViewedProducts } from '@/features/analytics/components/AnalyticsMostViewedProducts'
import { AnalyticsAudienceLocations } from '@/features/analytics/components/AnalyticsAudienceLocations'
import { AnalyticsPrimeTime } from '@/features/analytics/components/AnalyticsPrimeTime'
import { useAnalyticsState } from '@/features/analytics/hooks/useAnalyticsState'
import { AnalyticsYouTube } from '@/features/analytics/components/AnalyticsYouTube'
import { AnalyticsMeta } from '@/features/analytics/components/AnalyticsMeta'

export const AnalyticsPage = () => {
  const {
    getStoreViews,
    loading,
    data,
    error,
    getProductViews,
    productViewsLoading,
    productViewsError,
    productViewsData,
  } = useAnalytics()
  const { isAuthenticated } = useAuthState()
  const {
    selectedTimeframe,
    setDailyVisitors,
    setTopTrafficSources,
    setProductViews,
    setStoreViews,
  } = useAnalyticsState()

  // store views
  useEffect(() => {
    if (isAuthenticated) {
      getStoreViews(Number(selectedTimeframe))
      getProductViews(Number(selectedTimeframe))
    }
  }, [isAuthenticated, selectedTimeframe])
  const filteredStoreViews = useMemo(
    () => data?.storeViews?.filter((view) => view?.country !== ''),
    [data]
  )
  useEffect(() => {
    if (filteredStoreViews) {
      setStoreViews(filteredStoreViews)
    }
  }, [filteredStoreViews])

  // product views
  console.log('productViewsData:', productViewsData)
  const sortedProductViews = useMemo(() => {
    return [...(productViewsData?.productViews || [])].sort(
      (a, b) => b.views - a.views
    )
  }, [productViewsData])
  console.log('sortedProductViews:', sortedProductViews)
  useEffect(() => {
    if (sortedProductViews) {
      setProductViews(sortedProductViews)
    }
  }, [sortedProductViews])

  // daily visitors
  const dailyVisitors = useMemo(() => {
    // First, create an object with all dates in the timeframe initialized to 0
    const today = new Date()
    const startDate = new Date()
    startDate.setDate(today.getDate() - Number(selectedTimeframe) + 1)

    const allDates = {}
    for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0]
      // @ts-ignore
      allDates[dateStr] = 0
    }

    // Then, populate the actual visitor counts
    filteredStoreViews?.forEach((view) => {
      const date = view?.viewedAt?.split('T')[0]
      if (date in allDates) {
        // @ts-ignore
        allDates[date] = (allDates[date] || 0) + 1
      }
    })

    return allDates
  }, [filteredStoreViews, selectedTimeframe])
  useEffect(() => {
    const chartData = Object.entries(dailyVisitors)
      .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
      .map(([date, count]) => ({
        date,
        count,
      }))
    setDailyVisitors(chartData)
  }, [dailyVisitors])

  // top traffic sources
  const topTrafficSources = useMemo(() => {
    // Count occurrences of each referrer
    const referrerCounts = filteredStoreViews?.reduce((acc, view) => {
      const referrer = view?.referrer || 'direct'
      // @ts-ignore
      acc[referrer] = (acc[referrer] || 0) + 1
      return acc
    }, {})

    // Convert to array format and sort by count
    const data = Object.entries(referrerCounts || {})
      .map(([source, count]) => ({
        source,
        count,
      }))
      .sort((a, b) => (b.count as number) - (a.count as number))

    setTopTrafficSources(data)
  }, [filteredStoreViews])

  return (
    <div className="h-full w-full">
      <AnalyticsHeading />
      <div className="grid grid-cols-2 gap-4 px-6 pb-6">
        <div className='col-span-2'>
          <AnalyticsYouTube />
        </div>
        <div className='col-span-2'>
          <AnalyticsMeta />
        </div>
        <AnalyticsDailyVisitor />
        <AnalyticsTopTrafficSources />
        <div className="grid grid-cols-2 gap-4">
          {/* <div className="col-span-2">
            <AnalyticsClickToBuyPerformance />
          </div> */}
          <div className="flex flex-col gap-4 h-full">
            <AnalyticsDroppedAtCheckout />
            <AnalyticsTotalIncome />
          </div>
          <AnalyticsClickToBuyPerformance />
        </div>
        <AnalyticsMostViewedProducts />
        <div className="col-span-2">
          <AnalyticsAudienceLocations />
        </div>
        <AnalyticsPrimeTime />
      </div>
    </div>
  )
}
