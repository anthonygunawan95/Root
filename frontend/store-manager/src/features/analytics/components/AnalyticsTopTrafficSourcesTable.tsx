import { useAnalyticsState } from '../hooks/useAnalyticsState'
import { useState, useMemo } from 'react'
import { DataTable } from '@setia/ui'
import type { ColumnDef } from '@tanstack/react-table'
import SortableHeader from '@/components/SortableHeader'
import { formatThousandSeparator } from '@/utils/function'

export const AnalyticsTopTrafficSourcesTable = () => {
  const { topTrafficSources } = useAnalyticsState()
  const [selectedTab, setSelectedTab] = useState('visitors')

  // Calculate total visitors for percentage calculation
  const totalVisitors = useMemo(() => {
    return (
      topTrafficSources?.reduce((sum, source) => sum + source.count, 0) || 0
    )
  }, [topTrafficSources])

  // Prepare data with percentage
  const tableData = useMemo(() => {
    return (
      topTrafficSources?.map((source) => ({
        ...source,
        percentage: totalVisitors
          ? ((source.count / totalVisitors) * 100).toFixed(2)
          : '0.00',
        visitors: source.count,
      })) || []
    )
  }, [topTrafficSources, totalVisitors])

  // Columns definition for DataTable
  const allColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        id: 'source',
        header: 'Traffic Source',
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <div className="flex flex-col justify-center">
              <span className="font-semibold text-black text-base leading-tight">
                {row.original.source === '$direct'
                  ? 'Direct'
                  : row.original.source}
              </span>
              <span className="text-xs text-gray-400 mt-0.5">
                Traffic Source
              </span>
            </div>
          </div>
        ),
        enableSorting: false,
      },
      {
        accessorKey: 'visitors',
        size: 100,
        header: ({ column }) => (
          <SortableHeader column={column} label="Visitors" />
        ),
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-center block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
        enableSorting: true,
        sortingFn: (rowA, rowB) => {
          const a = rowA.original.visitors ?? 0
          const b = rowB.original.visitors ?? 0
          return a < b ? -1 : a > b ? 1 : 0
        },
        meta: { align: 'right' },
      },
      {
        accessorKey: 'percentage',
        size: 100,
        header: ({ column }) => (
          <SortableHeader column={column} label="Percentage" />
        ),
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-center block">
            {getValue<string>() ? `${getValue<string>()}%` : '-'}
          </span>
        ),
        enableSorting: true,
        sortingFn: (rowA, rowB) => {
          const a = parseFloat(rowA.original.percentage ?? '0')
          const b = parseFloat(rowB.original.percentage ?? '0')
          return a < b ? -1 : a > b ? 1 : 0
        },
        meta: { align: 'right' },
      },
      {
        accessorKey: 'trend',
        size: 100,
        header: ({ column }) => (
          <SortableHeader column={column} label="Trend" />
        ),
        cell: ({ getValue }) => (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-green-100 text-green-700 font-semibold text-xs float-center">
            <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
              <path
                d="M8 12V4M8 4L4 8M8 4l4 4"
                stroke="#027A48"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {getValue<number>() ? `${getValue<number>()}%` : '15%'}
          </span>
        ),
        enableSorting: true,
        sortingFn: (rowA, rowB) => {
          const a = rowA.original.trend ?? 0
          const b = rowB.original.trend ?? 0
          return a < b ? -1 : a > b ? 1 : 0
        },
        meta: { align: 'right' },
      },
    ],
    []
  )

  // Filter columns based on selected tab
  const columns = useMemo(() => {
    const baseColumns = [allColumns[0]] // Always show the source column
    const metricColumn = allColumns.find(
      (col) => 'accessorKey' in col && col.accessorKey === selectedTab
    )
    if (metricColumn) {
      baseColumns.push(metricColumn)
    }

    return baseColumns
  }, [allColumns, selectedTab])

  return (
    <div className="rounded-3xl bg-gray-100 p-0 w-full">
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-xl font-bold flex-1">Top Traffic Sources</h2>
      </div>
      <div className="flex flex-col w-full">
        {topTrafficSources?.map((source) => (
          <div className="flex flex-row items-center justify-between w-full last:border-b-0 border-b border-black/10 py-2">
            <div className="flex flex-row items-center justify-between gap-2 w-full">
              <p className="text-base text-black">
                {source.source === '$direct' ? 'Direct' : source.source}
              </p>
              <p className="text-base text-black">
                {formatThousandSeparator(source.count)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
