import {
  FundraisingCampaignQueryFragment,
  FundraisingStatus,
  TipsFragment,
} from '@/queries/generated/graphql'
import { ColumnDef } from '@tanstack/react-table'
import SortableHeader from '@/components/SortableHeader'
import { Link } from 'react-router-dom'
import { Badge, Button } from '@setia/ui'
import { EyeIcon, PencilIcon, Trash2Icon } from 'lucide-react'
import { format } from 'date-fns'
import {
  calculatePercentage,
  formatThousandSeparator,
  withTimestamp,
} from '@/utils/function'

export const tipsColumns: ColumnDef<TipsFragment>[] = [
  {
    accessorKey: 'userEmail',
    header: 'From',
    cell: ({ row }) => {
      const { isAnonymous, userEmail } = row.original
      return <span>{isAnonymous ? 'Anonymous' : userEmail}</span>
    },
  },
  {
    accessorKey: 'message',
    header: 'Message',
  },
  {
    accessorKey: 'amount',
    size: 100,
    header: 'Tip (IDR)',
    cell: ({ row }) => (
      <span>{formatThousandSeparator(row.original.amount)}</span>
    ),
  },
  {
    accessorKey: 'serviceFee',
    size: 100,
    header: 'Service Fee (IDR)',
    cell: ({ row }) => (
      <span className="text-red-500">
        -{formatThousandSeparator(Math.round(row.original.amount * 0.05))}
      </span>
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
