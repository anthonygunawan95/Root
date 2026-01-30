import { useMemo, useState } from 'react'
import { DataTable } from '@setia/ui'
import { ColumnDef } from '@tanstack/react-table'
import { useMetaDebugToken } from '@/hooks/meta/useMetaDebugToken'
import { useAnalyticsMeta } from '../hooks/useAnalyticsMeta'

const TABS = [
  { label: 'Age Group', value: 'age'},
  { label: 'Gender', value: 'gender'},
  { label: 'City', value: 'city'},
]

export const AnalyticsMeta = () => {  
  const [selectedTab, setSelectedTab] = useState('age')
  const { igUserId } = useMetaDebugToken()
  const { igProfile, insights } = useAnalyticsMeta(igUserId)

  const dataTable = useMemo(() => {
    if (selectedTab === 'gender') {
      return insights.data?.gender
    }

    if (selectedTab === 'city') {
      return insights.data?.city
    }

    return insights.data?.age
  }, [selectedTab, insights])

  const renderTabs = () => TABS.map((tab) => (
    <button
      key={tab.value}
      onClick={() => setSelectedTab(tab.value)}
      className={`px-5 py-2 rounded-xl font-semibold text-sm transition-colors ${
        selectedTab === tab.value
          ? 'bg-green-700 text-white shadow'
          : 'bg-transparent text-gray-500'
      }`}
    >
      {tab.label}
    </button>
  ))

  const columns = useMemo<ColumnDef<any, any>[]>(() => {
    return [
      {
        header: 'Segment',
        accessorKey: 'segment',
        enableSorting: false,
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
      },
      {
        header: () => <span className='block text-right'>Followers</span>,
        accessorKey: 'followers',
        enableSorting: false,
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-right block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
      },
    ]
  }, [])

  if (!igProfile.data) return null

  return (
    <div className="self-stretch p-4 bg-gray-100 rounded-3xl flex flex-col justify-start items-start gap-4 overflow-hidden">
      <div className='flex w-full items-start justify-between'>
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Meta
        </div>
        <div className="flex gap-2 bg-gray-200 rounded-2xl p-1">
          {renderTabs()}
        </div>
      </div>

      <div className='flex w-full items-start justify-start gap-40'>
        <div>
          {/* channel overview */}
          <div className="flex gap-4 items-center justify-start w-full">
            <div className="w-24 h-24 overflow-hidden rounded-full">
              <img src={igProfile.data?.profile_picture_url} alt={`yt-avatar-ig`} />
            </div>
            <div className='flex flex-col'>
              <a href={igProfile.data.ig_url ?? ''} className='font-extrabold block text-2xl'>{igProfile.data?.username}</a>
              <span className='block text-lg'>{igProfile.data?.name}</span>
            </div>
          </div>

          {/* Analytics */}
          <div className='flex mt-4 gap-6 items-start justify-start w-full'>
            <div className='p-3'>
              <p className='justify-start text-zinc-800 text-sm font-normal font-["Inter"] leading-snug'>Following</p>
              <p className='mt-2 text-5xl font-bold font-["Inter"] leading-10 text-green-700'>{igProfile.data?.follows_count ?? 0}</p>
            </div>
            <div className='p-3'>
              <p className='justify-start text-zinc-800 text-sm font-normal font-["Inter"] leading-snug'>Followers</p>
              <p className='mt-2 text-5xl font-bold font-["Inter"] leading-10 text-green-700'>{igProfile.data?.followers_count ?? 0}</p>
            </div>
          </div>
        </div>

        {/* Demographics */}
        <div>
          <DataTable
            pagination={false}
            data={dataTable}
            columns={columns}
            pageSize={5}
            loading={insights.loading}
            tableRowClassName="bg-white last:rounded-b-3xl"
            paginationClassName="bg-white border-t border-t-gray-200"
          />
        </div>
      </div>
    </div>
  )
}
