import SortableHeader from '@/components/SortableHeader'
import { formatThousandSeparator } from '@/utils/function'
import { DataTable } from '@setia/ui'
import { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { useMemo } from 'react'
import { usePayments } from '../hooks/usePayments'
import { useEarningsState } from '../hooks/useEarningsState'
import { PRODUCT_TYPES } from '@/features/products/constants'

export const WithdrawalsHistory = () => {
  const { withdrawals, withdrawalStatus } = useEarningsState()
  console.log('withdrawals', withdrawals)

  const filteredWithdrawals = useMemo(() => {
    if (withdrawalStatus === 'all') {
      return withdrawals
    }

    return withdrawals.filter((withdrawal) => {
      return withdrawal.status === withdrawalStatus
    })
  }, [withdrawals, withdrawalStatus])

  const columns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'createdAt',
        header: ({ column }) => <SortableHeader column={column} label="Date" />,
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base">
            {format(new Date(getValue<string>()), 'dd MMM yyyy')}
          </span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: 'destination',
        header: ({ column }) => (
          <SortableHeader column={column} label="Destination" />
        ),
        cell: ({ getValue }) => (
          <span className=" text-black text-base text-left block">
            {getValue<string>()}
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
      //   {
      //     accessorKey: 'amount',
      //     header: ({ column }) => (
      //       <SortableHeader column={column} label="Remaining (IDR)" />
      //     ),
      //     cell: ({ getValue }) => (
      //       <span className="font-semibold text-black text-base text-left block">
      //         {formatThousandSeparator(getValue<number>() ?? 0)}
      //       </span>
      //     ),
      //     enableSorting: true,
      //     sortingFn: (rowA, rowB) => {
      //       const a = rowA.original.value ?? 0
      //       const b = rowB.original.value ?? 0
      //       return a < b ? -1 : a > b ? 1 : 0
      //     },
      //   },
      {
        accessorKey: 'status',
        header: ({ column }) => (
          <SortableHeader column={column} label="Status" />
        ),
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-left block capitalize">
            {getValue<string>()}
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
      <p className="text-xl font-bold">Payout History</p>

      <DataTable
        data={filteredWithdrawals}
        columns={columns}
        tableRowClassName="bg-white last:rounded-b-3xl"
        paginationClassName="bg-white border-t border-t-gray-200"
      />
    </div>
  )
}
