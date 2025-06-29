import { useWhoami } from '@/hooks/auth/useWhoami'
import { DashboardHeading } from '@/features/dashboard/DashboardHeading'
import { DashboardOverallView } from '@/features/dashboard/DashboardOverallView'
import { DashboardTargetGrowth } from '@/features/dashboard/DashboardTargetGrowth'
import { DashboardWatchtime } from '@/features/dashboard/DashboardWatchtime'
import { DashboardMostPopular } from '@/features/dashboard/DashboardMostPopular'
import { DashboardRootRanks } from '@/features/dashboard/DashboardRootRanks'
import { DashboardAdvisedStrategy } from '@/features/dashboard/DashboardAdvisedStrategy'

export const Homepage = () => {
  const { data, loading, error } = useWhoami()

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
