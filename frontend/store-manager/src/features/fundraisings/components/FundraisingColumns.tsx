import {
  FundraisingCampaignQueryFragment,
  FundraisingStatus,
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

export const fundraisingsColumns: ColumnDef<FundraisingCampaignQueryFragment>[] =
  [
    {
      accessorKey: 'product',
      header: 'Product',
      cell: ({ row }) => {
        const {
          product: { imageURLs },
          title,
        } = row.original
        return (
          <div className="flex items-center gap-3">
            <img
              src={withTimestamp(imageURLs[0] || '') || '/placeholder.svg'}
              alt={title}
              className="rounded-lg object-cover w-10 h-10"
            />
            <div className="space-y-0.5">
              <div className="text-sm font-semibold text-black">{title}</div>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: 'raised',
      size: 100,
      header: ({ column }) => <SortableHeader column={column} label="Raised" />,
      cell: ({ row }) => (
        <span>
          {formatThousandSeparator(
            row.original.contributions_aggregate.aggregate?.sum?.amount || 0
          )}
        </span>
      ),
      sortingFn: (rowA, rowB) => {
        const a =
          rowA.original.contributions_aggregate.aggregate?.sum?.amount || 0
        const b =
          rowB.original.contributions_aggregate.aggregate?.sum?.amount || 0
        return a < b ? -1 : a > b ? 1 : 0
      },
    },
    {
      accessorKey: 'progress',
      size: 100,
      header: 'Progress',

      cell: ({ row }) => {
        if (row.original.status === FundraisingStatus.Draft) {
          return
        }

        return (
          <Badge
            variant={
              row.original.status === FundraisingStatus.Live
                ? 'warning'
                : row.original.status === FundraisingStatus.Failed
                ? 'error'
                : 'success'
            }
          >
            {calculatePercentage(
              row.original.contributions_aggregate.aggregate?.sum?.amount || 0,
              row.original.amount
            ) + '%'}
          </Badge>
        )
      },
    },
    {
      accessorKey: 'amount',
      size: 100,
      header: ({ column }) => <SortableHeader column={column} label="Target" />,
      cell: ({ row }) => (
        <span>{formatThousandSeparator(row.original.amount)}</span>
      ),
    },
    {
      accessorKey: 'supporters',
      size: 100,
      header: ({ column }) => (
        <SortableHeader column={column} label="Supporters" />
      ),
      cell: ({ row }) => {
        return (
          <span>
            {formatThousandSeparator(
              row.original.contributions_aggregate.aggregate?.count || 0
            )}
          </span>
        )
      },
      sortingFn: (rowA, rowB) => {
        const a = rowA.original.contributions_aggregate.aggregate?.count || 0
        const b = rowB.original.contributions_aggregate.aggregate?.count || 0
        return a < b ? -1 : a > b ? 1 : 0
      },
    },
    {
      accessorKey: 'deadline',
      size: 100,
      header: ({ column }) => (
        <SortableHeader column={column} label="Deadline" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-gray-500">
            {row.original.deadline
              ? format(new Date(row.original.deadline), 'PP')
              : '-'}
          </div>
        )
      },
    },

    {
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <div className="flex gap-2 justify-end">
          <Link to={`/fundraising/${row.original.ID}`}>
            <Button
              variant="ghost"
              className="border-0 text-green-600 font-bold"
            >
              <EyeIcon className="w-4 h-4 mr-1" />
              VIEW
            </Button>
          </Link>
        </div>
      ),
    },
  ]
