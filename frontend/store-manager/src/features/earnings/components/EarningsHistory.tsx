import SortableHeader from '@/components/SortableHeader'
import { formatThousandSeparator } from '@/utils/function'
import { Badge, DataTable, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@setia/ui'
import { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { useMemo } from 'react'
import { usePayments } from '../hooks/usePayments'
import { useEarningsState } from '../hooks/useEarningsState'
import { PRODUCT_TYPES } from '@/features/products/constants'
import { InfoIcon } from 'lucide-react'

export const EarningsHistory = () => {
  const { orders, orderStatus } = useEarningsState()

  const filteredOrders = useMemo(() => {
    if (orderStatus === 'all') return orders
    return orders.filter((order) => order.paymentStatus === orderStatus)
  }, [orders, orderStatus])

  const getStatusVariant = (status: string) => {
    if (status === 'pending' || status === 'processing') {
      return 'warning'
    } else if (status === 'completed') {
      return 'success'
    } else if (status === 'failed') {
      return 'error'
    } else {
      return 'info'
    }
  }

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
          <div className='flex gap-1 items-center'>
            <SortableHeader column={column} label="Amount (IDR)" />
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <InfoIcon className="w-4 h-4 text-white fill-gray-500" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    FInal amount: After 5% management fee + 3.5% transaction fee
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        ),
        cell: ({ getValue }) => (
          <span className=" text-black text-base text-left block">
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
      {
        accessorKey: 'paymentStatus',
        header: 'Status',
        cell: ({ row }) => (
          <Badge
            variant={getStatusVariant(row.original.paymentStatus)}
            className="capitalize"
          >
            {row.original.paymentStatus}
          </Badge>
        ),
      },
    ],
    []
  )
  //   console.log(data)

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xl font-bold">Activity</p>

      <DataTable
        data={filteredOrders}
        columns={columns}
        tableRowClassName="bg-white last:rounded-b-3xl"
        paginationClassName="bg-white border-t border-t-gray-200"
      />
    </div>
  )
}
