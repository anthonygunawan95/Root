import { Card } from '@/pages/Home/Card'
import { AnalyticsTopTrafficSourcesTable } from '../analytics/components/AnalyticsTopTrafficSourcesTable'
import { useAnalyticsState } from '../analytics/hooks/useAnalyticsState'

export const DashboardRootRanks = () => {
  const { topTrafficSources } = useAnalyticsState()
  console.log({ topTrafficSources })
  return (
    <Card className="h-full gap-6">
      <AnalyticsTopTrafficSourcesTable />
    </Card>
  )
}
