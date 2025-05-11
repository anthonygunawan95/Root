import PageHeading from '@/components/PageHeading'
import { Button, DataTable, Input } from '@setia/ui'
import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ACTIVE_STATUSES } from '../constants'
import { ProductStatus, Store_Products } from '@/queries/generated/graphql'
import { productColumns } from './ProductColumns'
import { useDebounce } from '@/hooks/useDebounce'
import StatusFilter from '@/components/StatusFilter'

type Props = {
  products: Store_Products[]
}

export default function ProductList({ products }: Props) {
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)

  const statuses = [
    {
      label: 'All',
      value: 'all',
    },
    ...ACTIVE_STATUSES,
  ]

  const filteredData = useMemo(() => {
    return products.filter((item) => {
      if (item.status === ProductStatus.Deleted) return false
      if (selectedStatus !== 'all' && item.status !== selectedStatus)
        return false
      if (
        debouncedSearch &&
        !item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
        return false
      return true
    })
  }, [products, selectedStatus, debouncedSearch])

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
          <StatusFilter<Store_Products>
            statuses={statuses}
            selectedStatus={selectedStatus}
            handleStatusChange={setSelectedStatus}
            data={products}
          />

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
