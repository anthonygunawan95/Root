import { LoadingSpinner } from '@/components/LoadingSpinner'
import TipsList from '@/features/tips/components/TipsList'
import { useTips } from '@/features/tips/hooks/useTips'

export const TipsPage = () => {
  const { tips, tipsLoading, tipsError, tipsAggregate } = useTips()

  if (tipsLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full bg-white">
        <LoadingSpinner className="h-10 w-10" />
      </div>
    )
  }

  if (tipsError) {
    return <div className="text-red-500">Error: {tipsError.message}</div>
  }

  if (!tipsAggregate || !tips) {
    return <div className="text-red-500">Error: No tips found</div>
  }

  return (
    <div className="h-full w-full">
      <TipsList tips={tips} tipsAggregate={tipsAggregate} />
    </div>
  )
}
