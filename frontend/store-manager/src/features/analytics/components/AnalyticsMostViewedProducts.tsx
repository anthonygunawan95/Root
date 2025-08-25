import { useAnalyticsState } from '../hooks/useAnalyticsState'
import { useState, useMemo } from 'react'
import { DataTable } from '@setia/ui'
import type { ColumnDef } from '@tanstack/react-table'
import SortableHeader from '@/components/SortableHeader'
import { PRODUCT_TYPES } from '@/features/products/constants'

const TABS = [
  { label: 'Views', value: 'views' },
  { label: 'Clicked', value: 'clicks' },
  { label: 'Revenue', value: 'revenue' },
]

export const AnalyticsMostViewedProducts = () => {
  const { productViews } = useAnalyticsState()
  const [selectedTab, setSelectedTab] = useState('views')

  // Columns definition for DataTable
  const allColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        id: 'image',
        header: 'Product',
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            {row.original.product.imageURLs.length > 0 && (
              <img
                src={row.original.product.imageURLs[0]}
                alt={row.original.product.name}
                className="w-10 h-10 rounded-lg object-cover bg-gray-200"
              />
            )}
            <div className="flex flex-col justify-center">
              <span className="font-semibold text-black text-base leading-tight">
                {row.original.product.name}
              </span>
              <span className="text-xs text-gray-400 mt-0.5">
                {
                  PRODUCT_TYPES[
                    row.original.product.type as keyof typeof PRODUCT_TYPES
                  ].label
                }
              </span>
            </div>
          </div>
        ),
        enableSorting: false,
      },
      {
        accessorKey: 'views',
        size: 100,
        header: ({ column }) => (
          <SortableHeader column={column} label="Views" />
        ),
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-center block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
        enableSorting: true,
        sortingFn: (rowA, rowB) => {
          const a = rowA.original.views ?? 0
          const b = rowB.original.views ?? 0
          return a < b ? -1 : a > b ? 1 : 0
        },
        meta: { align: 'right' },
      },
      {
        accessorKey: 'clicks',
        size: 100,
        header: ({ column }) => (
          <SortableHeader column={column} label="Clicked" />
        ),
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-center block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
        enableSorting: true,
        sortingFn: (rowA, rowB) => {
          const a = rowA.original.clicks ?? 0
          const b = rowB.original.clicks ?? 0
          return a < b ? -1 : a > b ? 1 : 0
        },
        meta: { align: 'right' },
      },
      {
        accessorKey: 'revenue',
        size: 100,
        header: ({ column }) => (
          <SortableHeader column={column} label="Revenue" />
        ),
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-center block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
        enableSorting: true,
        sortingFn: (rowA, rowB) => {
          const a = rowA.original.revenue ?? 0
          const b = rowB.original.revenue ?? 0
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
            {getValue<number>() ? `${getValue<number>()}%` : '20%'}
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
    const baseColumns = [allColumns[0]] // Always show the product column
    const metricColumn = allColumns.find(
      (col) => 'accessorKey' in col && col.accessorKey === selectedTab
    )
    const trendColumn = allColumns.find(
      (col) => 'accessorKey' in col && col.accessorKey === 'trend'
    )

    if (metricColumn) {
      baseColumns.push(metricColumn)
    }
    if (trendColumn) {
      baseColumns.push(trendColumn)
    }

    return baseColumns
  }, [allColumns, selectedTab])

  return (
    <div className="rounded-3xl bg-gray-100 p-6 w-full">
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-xl font-bold flex-1">Most Products</h2>
        <div className="flex gap-2 bg-gray-200 rounded-2xl p-1">
          {TABS.map((tab) => (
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
          ))}
        </div>
      </div>
      <DataTable
        data={productViews || []}
        columns={columns}
        pageSize={5}
        loading={false}
        tableRowClassName="bg-white last:rounded-b-3xl"
        paginationClassName="bg-white border-t border-t-gray-200"
      />
    </div>
  )
}
