import { FundraisingContribution } from '@/queries/generated/graphql'
import { ColumnDef } from '@tanstack/react-table'
import SortableHeader from '@/components/SortableHeader'
import { format } from 'date-fns'
import { formatThousandSeparator } from '@/utils/function'

export const fundraisingsDetailColumns: ColumnDef<FundraisingContribution>[] = [
  {
    accessorKey: 'from',
    header: 'From',
    cell: ({ row }) => {
      const { isAnonymous, userEmail } = row.original
      return <span>{isAnonymous ? 'Anonymous' : userEmail}</span>
    },
  },
  {
    accessorKey: 'amount',
    header: ({ column }) => (
      <SortableHeader column={column} label="Amount Donated (IDR)" />
    ),
    cell: ({ row }) => (
      <span>{formatThousandSeparator(row.original.amount || 0)}</span>
    ),
  },
  {
    accessorKey: 'createdAt',
    header: 'Date',
    enableSorting: true,
    size: 160,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span>{format(new Date(row.original.createdAt), 'PP')}</span>
        <span className="text-gray-500">
          {format(new Date(row.original.createdAt), 'HH:mm')}
        </span>
      </div>
    ),
  },
]
