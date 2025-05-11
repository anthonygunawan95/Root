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

export const productColumns: ColumnDef<Store_Products>[] = [
  {
    accessorKey: 'product',
    header: 'Product',
    cell: ({ row }) => {
      const { imageURL, name, type } = row.original
      return (
        <div className="flex items-center gap-3">
          <img
            src={imageURL || '/placeholder.svg'}
            alt={name}
            className="rounded-lg object-cover w-10 h-10"
          />
          <div className="space-y-0.5">
            <div className="text-sm font-semibold text-black">{name}</div>
            <div className="text-sm text-gray-500">
              {PRODUCT_TYPES[type as keyof typeof PRODUCT_TYPES]}
            </div>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: 'views',
    header: ({ column }) => <SortableHeader column={column} label="Views" />,
    cell: ({ row }) => (
      <span>{row.original.product_views_aggregate.aggregate?.count}</span>
    ),
    sortingFn: (rowA, rowB) => {
      const a = rowA.original.product_views_aggregate.aggregate?.count || 0
      const b = rowB.original.product_views_aggregate.aggregate?.count || 0
      return a < b ? -1 : a > b ? 1 : 0
    },
  },
  {
    accessorKey: 'conversion',
    header: ({ column }) => (
      <SortableHeader column={column} label="Conversion" />
    ),
    cell: ({ row }) => (
      <span>{row.original.orders_aggregate.aggregate?.count}</span>
    ),
    sortingFn: (rowA, rowB) => {
      const a = rowA.original.orders_aggregate.aggregate?.count || 0
      const b = rowB.original.orders_aggregate.aggregate?.count || 0
      return a < b ? -1 : a > b ? 1 : 0
    },
  },
  {
    accessorKey: 'publishedAt',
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
    header: 'Status',
    cell: ({ row }) => <StatusSwitch productData={row.original} />,
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => (
      <div className="flex gap-2 justify-end">
        <Link to={`/products/${row.original.ID}/edit`}>
          <Button variant="ghost" className="border-0">
            <PencilIcon className="w-4 h-4" />
          </Button>
        </Link>
        <DeleteProductDialog
          triggerComponent={
            <Button variant="ghost" className="border-0">
              <Trash2Icon className="w-4 h-4" />
            </Button>
          }
          productID={row.original.ID}
        />
      </div>
    ),
  },
]
