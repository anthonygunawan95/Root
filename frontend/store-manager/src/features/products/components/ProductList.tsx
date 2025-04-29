import PageHeading from '@/components/PageHeading'
import { useStoreState } from '@/state'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  classNames,
  DataTable,
  Input,
  Switch,
} from '@setia/ui'
import { ColumnDef } from '@tanstack/react-table'
import {
  ArrowDown,
  ArrowUp,
  PencilIcon,
  PlusIcon,
  Search,
  Trash2Icon,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCT_STATUS, PRODUCT_TYPES } from '../constants'
import DeleteProductDialog from './DeleteProductDialog'
import { ProductStatus, Store_Products } from '@/queries/generated/graphql'
import StatusSwitch from './StatusSwitch'
import { format } from 'date-fns'
import { getActiveStatuses } from '../functions'

export default function ProductList() {
  const productColumns: ColumnDef<Store_Products>[] = [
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
      header: ({ column }) => (
        <button
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="flex items-center gap-1 text-left font-medium"
        >
          Views
          {column.getIsSorted() === 'asc' && <ArrowUp className="w-4 h-4" />}
          {column.getIsSorted() === 'desc' && <ArrowDown className="w-4 h-4" />}
        </button>
      ),
      cell: ({ row }) => (
        <span>{row.original.product_views_aggregate.aggregate?.count}</span>
      ),
    },
    {
      accessorKey: 'conversion',
      header: ({ column }) => (
        <button
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="flex items-center gap-1 text-left font-medium"
        >
          Conversion
          {column.getIsSorted() === 'asc' && <ArrowUp className="w-4 h-4" />}
          {column.getIsSorted() === 'desc' && <ArrowDown className="w-4 h-4" />}
        </button>
      ),
      cell: ({ row }) => (
        <span>{row.original.orders_aggregate.aggregate?.count}</span>
      ),
    },
    {
      accessorKey: 'publishedAt',
      header: ({ column }) => (
        <button
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="flex items-center gap-1 text-left font-medium"
        >
          Posted on
          {column.getIsSorted() === 'asc' && <ArrowUp className="w-4 h-4" />}
          {column.getIsSorted() === 'desc' && <ArrowDown className="w-4 h-4" />}
        </button>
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

  const { products } = useStoreState()

  const [selectedStatus, setSelectedStatus] = useState('all')
  const [search, setSearch] = useState('')

  const statuses = [
    {
      label: 'All',
      value: 'all',
    },
    ...getActiveStatuses(),
  ]

  const filteredData = products.filter((item) => {
    if (item.status === ProductStatus.Deleted) {
      return false
    }
    if (selectedStatus !== 'all' && item.status !== selectedStatus) {
      return false
    }
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) {
      return false
    }
    return true
  })

  return (
    <div className="p-6">
      <div className="text-black flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <PageHeading
            title="Product Listing"
            breadcrumbs={[{ name: 'Product Listing' }]}
          />
          <Link to="/products/add">
            <Button
              variant="primary"
              className={
                'font-semibold text-sm uppercase gap-2 shadow-sm px-5 py-2.5 rounded-[39px] text-black-50'
              }
            >
              Add Product
            </Button>
          </Link>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {statuses.map(({ label, value }) => (
              <button
                onClick={() => setSelectedStatus(value)}
                className={`px-4 py-2  rounded-lg inline-flex justify-center items-center gap-1 ${
                  value === selectedStatus
                    ? 'bg-green-700 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                <div className="text-center justify-start text-sm font-semibold leading-normal">
                  {label}
                </div>
              </button>
            ))}
          </div>

          <div className="relative">
            <Input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-11 pr-4 py-2 h-[40px] rounded-xl bg-gray-200 text-gray-400 outline-none border-0"
            />
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <Search />
            </span>
          </div>
        </div>

        <DataTable
          data={filteredData}
          columns={productColumns}
          loading={false}
        />
      </div>
    </div>
  )
}
