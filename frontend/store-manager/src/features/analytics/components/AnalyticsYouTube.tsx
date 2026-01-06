import { useMemo, useState } from 'react'
import { useAnalyticsState } from '../hooks/useAnalyticsState'
import { useAnalyticsYouTube } from '../hooks/useAnalyticsYouTube'
import { DataTable } from '@setia/ui'
import { ColumnDef } from '@tanstack/react-table'

const TABS = [
  { label: 'Audience', value: 'audience'},
  { label: 'Views by Country', value: 'country'},
  { label: 'Views per Videos', value: 'video'},
]

export const AnalyticsYouTube = () => {
  const { selectedTimeframe } = useAnalyticsState()

  const timeFrame = useMemo(() => {
    const start = new Date()
    const end = new Date()

    start.setDate(end.getDate() - Number(selectedTimeframe))

    const startFormatDate = start.toISOString().split('T')[0]
    const endFormatDate = end.toISOString().split('T')[0]

    return {
      startDate: startFormatDate,
      endDate: endFormatDate,
    }
  }, [selectedTimeframe])

  const {
    channelInfo,
    watchTime,
    insights
  } = useAnalyticsYouTube({ startDate: timeFrame.startDate, endDate: timeFrame.endDate })
  
  const [selectedTab, setSelectedTab] = useState('audience')

  const columnHeaders = useMemo<ColumnDef<any, any>[]>(() => {
    return [
      {
        id: 'ageGroup',
        header: 'Age Group',
        enableSorting: false,
        accessorKey: 'ageGroup',
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
      },
      {
        id: 'gender',
        header: 'Gender',
        enableSorting: false,
        accessorKey: 'gender',
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
      },
      {
        id: 'video',
        header: 'Video',
        enableSorting: false,
        accessorKey: 'video',
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
      },
      {
        id: 'country',
        header: 'Country',
        enableSorting: false,
        accessorKey: 'country',
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
      },

      {
        id: 'views',
        header: () => <span className='block text-right'>Views</span>,
        enableSorting: false,
        accessorKey: 'views',
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-right block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
      },
      {
        id: 'share',
        header: () => <span className='block text-right'>Share</span>,
        enableSorting: false,
        accessorKey: 'share',
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-right block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
      },
      {
        id: 'viewPercentage',
        header: () => <span className='block text-right'>% of viewers</span>,
        enableSorting: false,
        accessorKey: 'viewerPercentage',
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-right block">
            {getValue<number>()?.toLocaleString()?? '-'}
          </span>
        ),
      },
    ]
  }, [])

  const headers = useMemo(() => {
    if (selectedTab === 'country') {
      return columnHeaders.filter(f =>
        f.id === 'country' ||
        f.id === 'views' || 
        f.id === 'share'
      )
    }

    if (selectedTab === 'video') {
      return columnHeaders.filter(f =>
        f.id === 'video' ||
        f.id === 'views'
      )
    }

    return columnHeaders.filter(f =>
      f.id === 'ageGroup' ||
      f.id === 'gender' || 
      f.id === 'viewPercentage'
    )
  }, [selectedTab])

  const dataTable = useMemo(() => {
    if (selectedTab === 'country') {
      return insights.viewsByCountry
    }

    if (selectedTab === 'video') {
      return insights.viewsByVideo
    }

    return insights.viewPercentageByAudience
  }, [selectedTab])


  const renderTabs = () => {
    return TABS.map((tab) => (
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
  }

  if (!channelInfo.data) return null

  return (
    <div className="self-stretch p-4 bg-gray-100 rounded-3xl flex flex-col justify-start items-start gap-4 overflow-hidden">
      <div className='flex w-full items-start justify-between'>
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          YouTube
        </div>
        <div className="flex gap-2 bg-gray-200 rounded-2xl p-1">
          {renderTabs()}
        </div>
      </div>

      <div className='flex w-full items-start justify-between gap-40'>
        <div className='flex-grow flex-shrink-0'>
          {/* channel overview */}
          <div className="flex gap-4 items-center justify-start w-full">
            <div className="w-24 h-24 overflow-hidden rounded-full">
              <img src={channelInfo.data.avatar} alt={`yt-avatar-${channelInfo.data.id}`} />
            </div>
            <div className='flex flex-col'>
              <span className='font-extrabold block text-2xl'>{channelInfo.data.name}</span>
              <a href={channelInfo.data.url} className='text-lg'>{channelInfo.data.username}</a>
              <span className='block mt-1 self-end'>{`Joined ${channelInfo.data.joinedYear}`} &bull; {`${channelInfo.data.totalVideos} videos`}</span>
            </div>
          </div>

          {/* Analytics */}
          <div className='flex mt-4 gap-6 items-start justify-start w-full'>
            <div className='p-3'>
              <p className='justify-start text-zinc-800 text-sm font-normal font-["Inter"] leading-snug'>Subscribers</p>
              <p className='mt-2 text-5xl font-bold font-["Inter"] leading-10 text-green-700'>{channelInfo.data.subscribersCount}</p>
            </div>
            <div className='p-3'>
              <p className='justify-start text-zinc-800 text-sm font-normal font-["Inter"] leading-snug'>Views</p>
              <p className='mt-2 text-5xl font-bold font-["Inter"] leading-10 text-green-700'>{channelInfo.data.viewCount}</p>
            </div>
            <div className='p-3'>
              <p className='justify-start text-zinc-800 text-sm font-normal font-["Inter"] leading-snug'>Watch Time</p>
              <p className='mt-2 text-5xl font-bold font-["Inter"] leading-10 text-green-700'>{watchTime}</p>
            </div>
          </div>
        </div>

        {/* Demographics */}
        <div>
          <DataTable
            pagination={false}
            data={dataTable}
            columns={headers}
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
