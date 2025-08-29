import SortableHeader from '@/components/SortableHeader'
import { formatThousandSeparator } from '@/utils/function'
import { DataTable } from '@setia/ui'
import { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { useMemo } from 'react'
import { usePayments } from '../hooks/usePayments'
import { useEarningsState } from '../hooks/useEarningsState'
import { PRODUCT_TYPES } from '@/features/products/constants'

export const EarningsHistory = () => {
  const { orders } = useEarningsState()

  const columns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'userEmail',
        header: ({ column }) => (
          <SortableHeader column={column} label="Supporter" />
        ),
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base">
            {getValue<string>()}
          </span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: 'product',
        header: ({ column }) => (
          <SortableHeader column={column} label="Product" />
        ),
        cell: ({ getValue }) => (
          <div className="flex items-center gap-2">
            {getValue<any>()?.imageURLs.length > 0 && (
              <img
                src={getValue<any>()?.imageURLs[0]}
                alt={getValue<any>()?.name}
                className="w-10 h-10 rounded-lg"
              />
            )}
            <div>
              <span className="font-semibold text-black text-base text-left block">
                {getValue<any>()?.name}
              </span>
              <p className="text-sm text-gray-500">
                {
                  PRODUCT_TYPES[
                    getValue<any>()?.type as keyof typeof PRODUCT_TYPES
                  ]?.label
                }
              </p>
            </div>
          </div>
        ),
        enableSorting: true,
        sortingFn: (rowA, rowB) => {
          const a = rowA.original.value ?? 0
          const b = rowB.original.value ?? 0
          return a < b ? -1 : a > b ? 1 : 0
        },
      },
      {
        accessorKey: 'createdAt',
        header: ({ column }) => <SortableHeader column={column} label="Date" />,
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-left block">
            {format(new Date(getValue<string>()), 'dd MMM yyyy')}
          </span>
        ),
        enableSorting: true,
        sortingFn: (rowA, rowB) => {
          const a = rowA.original.value ?? 0
          const b = rowB.original.value ?? 0
          return a < b ? -1 : a > b ? 1 : 0
        },
      },
      {
        accessorKey: 'amount',
        header: ({ column }) => (
          <SortableHeader column={column} label="Amount (IDR)" />
        ),
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-left block">
            {formatThousandSeparator(getValue<number>() ?? 0)}
          </span>
        ),
        enableSorting: true,
        sortingFn: (rowA, rowB) => {
          const a = rowA.original.value ?? 0
          const b = rowB.original.value ?? 0
          return a < b ? -1 : a > b ? 1 : 0
        },
      },
    ],
    []
  )
  //   console.log(data)

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xl font-bold">Activity</p>

      <DataTable
        data={orders}
        columns={columns}
        tableRowClassName="bg-white last:rounded-b-3xl"
        paginationClassName="bg-white border-t border-t-gray-200"
      />
    </div>
  )
}
