import MetricWidget from '@/components/MetricWidget'
import PageHeading from '@/components/PageHeading'
import { FundraisingCampaignQueryFragment } from '@/queries/generated/graphql'
import { calculatePercentage, formatThousandSeparator } from '@/utils/function'
import { Button, DataTable, Progress } from '@setia/ui'
import { format, formatDistanceStrict } from 'date-fns'
import { Calendar } from 'lucide-react'
import { useMemo } from 'react'
import { fundraisingsDetailColumns } from './FundraisingDetailColumns'
import { Link } from 'react-router-dom'

type Props = {
  fundraising: FundraisingCampaignQueryFragment
}

export default function FundraisingDetail({ fundraising }: Props) {
  const progress = useMemo(() => {
    return calculatePercentage(
      fundraising.contributions_aggregate.aggregate?.sum?.amount || 0,
      fundraising.amount
    )
  }, [fundraising])

  return (
    <div className="p-6">
      <div className="text-black flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <PageHeading
            title={fundraising.title}
            breadcrumbs={[
              { name: 'My Store', href: '/store' },
              { name: 'Fundraising', href: '/fundraising' },
              { name: fundraising.title },
            ]}
          />

          <Link to={`/products/${fundraising.productID}/edit`}>
            <Button className="px-5 py-2.5 bg-green-700 rounded-[39px] inline-flex justify-center items-center gap-1">
              <div className="text-center justify-start text-stone-50 text-sm font-semibold leading-normal">
                EDIT FUNDRAISING
              </div>
            </Button>
          </Link>
        </div>

        <Progress value={progress} />

        <div className="grid grid-cols-4 gap-6">
          <MetricWidget
            label="Raised so far"
            withCurrency
            value={formatThousandSeparator(
              fundraising.contributions_aggregate.aggregate?.sum?.amount || 0
            )}
          />
          <MetricWidget
            label="Target"
            withCurrency
            value={formatThousandSeparator(fundraising.amount || 0)}
          />
          <MetricWidget
            label="Total Supporters"
            value={formatThousandSeparator(
              fundraising.contributions_aggregate.aggregate?.count || 0
            )}
          />
          <MetricWidget
            label="Deadline"
            additionalInfo={
              <div className="flex gap-1 items-center">
                <Calendar className="w-5 h-5 fill-green-700 text-gray-200" />
                <span className="text-xs text-zinc-800">
                  {format(new Date(fundraising.deadline), 'd MMMM yyyy')}
                </span>
              </div>
            }
            value={formatDistanceStrict(
              new Date(),
              new Date(fundraising.deadline)
            )}
          />
        </div>

        <DataTable
          data={fundraising.contributions}
          columns={fundraisingsDetailColumns}
          loading={false}
        />
      </div>
    </div>
  )
}
