import PageHeading from '@/components/PageHeading'
import { useAuthState } from '@/state'
import { DataTable } from '@setia/ui'
import { useMemo, useState } from 'react'
import StatusFilter from '@/components/StatusFilter'
import { FUNDRAISING_STATUS_FILTERS } from '../constants'
import {
  FundraisingCampaignQueryFragment,
  FundraisingStatus,
} from '@/queries/generated/graphql'
import { fundraisingsColumns } from './FundraisingColumns'

type Props = {
  fundraisings: FundraisingCampaignQueryFragment[]
}

export default function FundraisingList({ fundraisings }: Props) {
  const { firstName } = useAuthState()
  const [selectedStatus, setSelectedStatus] = useState('all')

  const filteredData = useMemo(() => {
    return fundraisings.filter((item) => {
      if (item.status === FundraisingStatus.Deleted) return false
      if (selectedStatus !== 'all' && item.status !== selectedStatus)
        return false

      return true
    })
  }, [fundraisings, selectedStatus])

  return (
    <div className="p-6">
      <div className="text-black flex flex-col gap-8">
        <PageHeading
          title={`Hey ${firstName}`}
          subtitle="Ready to rally support for your next big thing?"
        />

        <StatusFilter
          statuses={FUNDRAISING_STATUS_FILTERS}
          selectedStatus={selectedStatus}
          handleStatusChange={setSelectedStatus}
          data={fundraisings}
          withCount
        />

        <DataTable
          data={filteredData}
          columns={fundraisingsColumns}
          loading={false}
        />
      </div>
    </div>
  )
}
