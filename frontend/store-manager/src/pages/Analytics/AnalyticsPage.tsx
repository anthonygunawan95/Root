import { useAnalytics } from '@/hooks/analytics/useAnalytics'
import { useAuthState } from '@/state'
import { useEffect } from 'react'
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
export const AnalyticsPage = () => {
  const { getCreatorAnalytics, loading, data, error } = useAnalytics()
  const { isAuthenticated } = useAuthState()

  useEffect(() => {
    if (isAuthenticated) {
      getCreatorAnalytics()
    }
  }, [isAuthenticated])

  return (
    <div className="h-full w-full">
      <AnalyticsHeading />
      <div className="grid grid-cols-2 gap-4 px-6 pb-6">
        <AnalyticsDailyVisitor />
        <AnalyticsTopTrafficSources />
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <AnalyticsClickToBuyPerformance />
          </div>
          <AnalyticsDroppedAtCheckout />
          <AnalyticsTotalIncome />
        </div>
        <AnalyticsMostViewedProducts />
        <AnalyticsAudienceLocations />
        <AnalyticsPrimeTime />
      </div>
    </div>
  )
}
