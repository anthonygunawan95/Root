import FundraisingDetail from '@/features/fundraisings/components/FundraisingDetail'
import { useGetFundraisingDetailQuery } from '@/queries/generated/graphql'
import { useParams } from 'react-router-dom'

export default function FundraisingDetailPage() {
  const { fundraisingId } = useParams<{ fundraisingId: string }>()

  const { data } = useGetFundraisingDetailQuery({
    variables: { ID: fundraisingId },
  })

  if (!data?.fundraising_campaigns_by_pk) return null

  return (
    <div className="h-full w-full">
      <FundraisingDetail fundraising={data.fundraising_campaigns_by_pk} />
    </div>
  )
}
