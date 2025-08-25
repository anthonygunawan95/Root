import { Store_Products } from '@/queries/generated/graphql'
import { ColumnDef } from '@tanstack/react-table'
import { PRODUCT_TYPES } from '../constants'
import SortableHeader from '@/components/SortableHeader'
import StatusSwitch from './StatusSwitch'
import { Link } from 'react-router-dom'
import { Button } from '@setia/ui'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import DeleteProductDialog from './DeleteProductDialog'
import { format } from 'date-fns'
import { formatThousandSeparator, withTimestamp } from '@/utils/function'

export const productColumns: ColumnDef<Store_Products>[] = [
  {
    accessorKey: 'product',
    header: 'Product',
    cell: ({ row }) => {
      const { imageURLs, name, type } = row.original
      return (
        <div className="flex items-center gap-3">
          <img
            src={withTimestamp(imageURLs[0] || '') || '/placeholder.svg'}
            alt={name}
            className="rounded-lg object-cover w-10 min-w-10 min-h-10 h-10"
          />
          <div className="space-y-0.5">
            <div className="text-sm font-semibold text-black">{name}</div>
            <div className="text-sm text-gray-500">
              {PRODUCT_TYPES[type as keyof typeof PRODUCT_TYPES].label}
            </div>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: 'views',
    size: 100,
    header: ({ column }) => <SortableHeader column={column} label="Views" />,
    cell: ({ row }) => (
      <span>
        {formatThousandSeparator(
          row.original.product_views_aggregate.aggregate?.count || 0
        )}
      </span>
    ),
    sortingFn: (rowA, rowB) => {
      const a = rowA.original.product_views_aggregate.aggregate?.count || 0
      const b = rowB.original.product_views_aggregate.aggregate?.count || 0
      return a < b ? -1 : a > b ? 1 : 0
    },
  },
  {
    accessorKey: 'conversion',
    size: 100,
    header: ({ column }) => (
      <SortableHeader column={column} label="Conversion" />
    ),
    cell: ({ row }) => (
      <span>
        {formatThousandSeparator(
          row.original.orders_aggregate.aggregate?.count || 0
        )}
      </span>
    ),
    sortingFn: (rowA, rowB) => {
      const a = rowA.original.orders_aggregate.aggregate?.count || 0
      const b = rowB.original.orders_aggregate.aggregate?.count || 0
      return a < b ? -1 : a > b ? 1 : 0
    },
  },
  {
    accessorKey: 'conversionRate',
    size: 100,
    header: ({ column }) => (
      <SortableHeader column={column} label="Conv. Rate" />
    ),
    cell: ({ row }) => {
      const views = row.original.product_views_aggregate.aggregate?.count || 0
      const orders = row.original.orders_aggregate.aggregate?.count || 0
      const rate = views === 0 ? 0 : (orders / views) * 100

      return <span>{rate.toFixed(2)}%</span>
    },
    sortingFn: (rowA, rowB) => {
      const viewsA = rowA.original.product_views_aggregate.aggregate?.count || 0
      const ordersA = rowA.original.orders_aggregate.aggregate?.count || 0
      const rateA = viewsA === 0 ? 0 : (ordersA / viewsA) * 100

      const viewsB = rowB.original.product_views_aggregate.aggregate?.count || 0
      const ordersB = rowB.original.orders_aggregate.aggregate?.count || 0
      const rateB = viewsB === 0 ? 0 : (ordersB / viewsB) * 100

      return rateA < rateB ? -1 : rateA > rateB ? 1 : 0
    },
  },
  {
    accessorKey: 'publishedAt',
    size: 100,
    header: ({ column }) => (
      <SortableHeader column={column} label="Posted on" />
    ),
    cell: ({ row }) => {
      return (
        <div className="text-gray-500">
          {row.original.publishedAt
            ? format(new Date(row.original.publishedAt), 'PP')
            : '-'}
        </div>
      )
    },
  },
  {
    accessorKey: 'status',
    size: 100,
    header: 'Status',
    cell: ({ row }) => <StatusSwitch productData={row.original} />,
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => (
      <div className="flex gap-2 justify-end">
        <Link to={`/products/${row.original.ID}/edit`}>
          <Button variant="ghost" className="border-0 text-primary">
            <PencilIcon className="w-4 h-4 " />
          </Button>
        </Link>
        <DeleteProductDialog
          triggerComponent={
            <Button variant="ghost" className="border-0 text-primary">
              <Trash2Icon className="w-4 h-4 " />
            </Button>
          }
          product={row.original}
        />
      </div>
    ),
  },
]
