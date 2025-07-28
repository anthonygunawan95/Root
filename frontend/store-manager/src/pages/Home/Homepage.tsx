import { useWhoami } from '@/hooks/auth/useWhoami'
import { DashboardHeading } from '@/features/dashboard/DashboardHeading'
import { DashboardOverallView } from '@/features/dashboard/DashboardOverallView'
import { DashboardTargetGrowth } from '@/features/dashboard/DashboardTargetGrowth'
import { DashboardWatchtime } from '@/features/dashboard/DashboardWatchtime'
import { DashboardMostPopular } from '@/features/dashboard/DashboardMostPopular'
import { DashboardRootRanks } from '@/features/dashboard/DashboardRootRanks'
import { DashboardAdvisedStrategy } from '@/features/dashboard/DashboardAdvisedStrategy'
import { AnalyticsDailyVisitor } from '@/features/analytics/components/AnalyticsDailyVisitor'
import { useEffect, useMemo } from 'react'
import { useAnalyticsState } from '@/features/analytics/hooks/useAnalyticsState'
import { useAnalytics } from '@/hooks/analytics/useAnalytics'
import { useAuthState } from '@/state/auth/useAuthState'
import { Card } from './Card'

export const Homepage = () => {
  const { data, loading, error } = useWhoami()
  const {
    getStoreViews,
    loading: storeViewsLoading,
    data: storeViewsData,
    error: storeViewsError,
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
    () => storeViewsData?.storeViews?.filter((view) => view?.country !== ''),
    [storeViewsData]
  )

  // daily visitors
  const dailyVisitors = useMemo(() => {
    // First, create an object with all dates in the timeframe initialized to 0
    const today = new Date()
    const startDate = new Date()
    startDate.setDate(today.getDate() - 7 + 1)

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
  useEffect(() => {
    const chartData = Object.entries(dailyVisitors)
      .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
      .map(([date, count]) => ({
        date,
        count,
      }))
    setDailyVisitors(chartData)
  }, [dailyVisitors])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <div className="h-full w-full">
      <DashboardHeading />
      <div className="grid grid-cols-2 gap-4 px-6 pb-6">
        <DashboardOverallView />
        <div className="grid grid-cols-2 gap-4">
          <DashboardTargetGrowth />
          <DashboardWatchtime />
          <DashboardMostPopular />
          <DashboardRootRanks />
          <div className="col-span-2 w-full">
            <DashboardAdvisedStrategy />
          </div>
        </div>
      </div>
    </div>
  )
}
