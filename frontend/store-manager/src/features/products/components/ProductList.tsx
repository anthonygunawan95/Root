import PageHeading from '@/components/PageHeading'
import { Button, DataTable, Input } from '@setia/ui'
import { Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ACTIVE_STATUSES, PRODUCT_TYPES } from '../constants'
import { ProductStatus, Store_Products } from '@/queries/generated/graphql'
import { productColumns } from './ProductColumns'
import { useDebounce } from '@/hooks/useDebounce'
import StatusFilter from '@/components/StatusFilter'
import { useAuthState } from '@/state'

type Props = {
  products: Store_Products[]
}

export default function ProductList({ products }: Props) {
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)

  const { firstName } = useAuthState()

  const statuses = [
    {
      label: 'All',
      value: 'all',
    },
    ...ACTIVE_STATUSES,
  ]

  const categories = [
    {
      label: 'All',
      value: 'all',
    },
    ...Object.keys(PRODUCT_TYPES).map((type) => ({
      label: PRODUCT_TYPES[type as keyof typeof PRODUCT_TYPES].label,
      value: type,
    })),
  ]

  const filteredData = useMemo(() => {
    return products.filter((item) => {
      if (item.status === ProductStatus.Deleted) return false
      if (selectedStatus !== 'all' && item.status !== selectedStatus)
        return false
      if (selectedCategory !== 'all' && item.type !== selectedCategory)
        return false
      if (
        debouncedSearch &&
        !item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
        return false
      return true
    })
  }, [products, selectedStatus, debouncedSearch, selectedCategory])

  return (
    <div className="p-6">
      <div className="text-black flex flex-col gap-8">
        <div className="self-stretch inline-flex justify-between items-center gap-16">
          <div className="w-96 inline-flex flex-col justify-start items-start gap-1.5">
            <div className="justify-start text-zinc-800 text-xl font-semibold leading-9">
              Hey {firstName},
            </div>
            <div className="self-stretch justify-center text-zinc-800 text-4xl font-semibold leading-10">
              Let's set up something great for your fans
            </div>
          </div>
          <div className="px-4 py-3 bg-gray-200 rounded-3xl inline-flex flex-1 flex-wrap justify-start items-start gap-3 overflow-hidden max-w-xl">
            {categories.map(({ label, value }) => (
              <div
                key={value}
                onClick={() => setSelectedCategory(value)}
                className="flex justify-start items-center gap-3 cursor-pointer hover:opacity-80"
              >
                <div
                  className={`px-5 py-2.5 rounded-[39px] flex justify-start items-center gap-2 ${
                    selectedCategory === value ? 'bg-green-700' : 'bg-gray-300'
                  }`}
                >
                  {selectedCategory === value ? (
                    <div className="w-5 h-5 relative bg-green-700 rounded-[10px] outline outline-2 outline-offset-[-2px] outline-green-100 overflow-hidden">
                      <div className="w-2 h-2 left-[6px] top-[6px] absolute bg-green-100 rounded-full" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 relative rounded-[10px] border-2 border-gray-500" />
                  )}
                  <div
                    className={`text-center justify-start uppercase ${
                      selectedCategory === value
                        ? 'text-green-100'
                        : 'text-gray-500'
                    } text-sm font-semibold leading-normal`}
                  >
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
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
                className="pl-11 pr-4 py-2 h-[45px] rounded-lg bg-gray-200 text-gray-400 outline-none border-0"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <Search />
              </span>
            </div>
          </div>

          <Link to="/products/add">
            <Button className="h-12 px-5 py-2.5 bg-green-700 rounded-[39px] inline-flex justify-center items-center gap-1 text-stone-50">
              <Plus />
              <div className="text-center justify-start  text-sm font-semibold leading-normal">
                ADD PRODUCT
              </div>
            </Button>
          </Link>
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
