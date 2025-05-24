import { LoadingSpinner } from '@/components/LoadingSpinner'
import FundraisingList from '@/features/fundraisings/components/FundraisingList'
import { useFundraisings } from '@/features/fundraisings/hooks/useFundraisings'

export const FundraisingPage = () => {
  const { fundraisings, fundraisingLoading, fundraisingError } =
    useFundraisings()

  if (fundraisingLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full bg-white">
        <LoadingSpinner className="h-10 w-10" />
      </div>
    )
  }

  if (fundraisingError) {
    return <div className="text-red-500">Error: {fundraisingError.message}</div>
  }

  return (
    <div className="h-full w-full">
      <FundraisingList fundraisings={fundraisings} />
    </div>
  )
}
