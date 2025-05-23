import NoStore from '@/features/store/components/NoStore'
import ProductList from '@/features/products/components/ProductList'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { useStore } from '@/features/store/hooks'
import { Store_Products } from '@/queries/generated/graphql'

export default function StorePage() {
  // store
  const { store, storeError, storeLoading, refetchStore } = useStore()

  if (storeLoading)
    return (
      <div className="flex flex-col items-center justify-center h-full w-full bg-white">
        <LoadingSpinner className="h-10 w-10" />
      </div>
    )

  if (!store) return <NoStore />

  return (
    <div className="h-full w-full">
      <ProductList products={store.products as Store_Products[]} />
    </div>
  )
}
