import { Store_Products } from '@/queries/generated/graphql'
import { atom, useAtom } from 'jotai'

import { StoreDetailsQuery } from '@/queries/generated/graphql'

// Extract the type of products
type ProductsType = NonNullable<
  StoreDetailsQuery['store_stores'][0]
>['products']

const _storeID = atom<string | null>(null)

const _products = atom<ProductsType>([])

export const useStoreState = () => {
  const [storeID, setStoreID] = useAtom(_storeID)

  const [products, setProducts] = useAtom(_products)

  return {
    storeID,
    setStoreID,

    products,
    setProducts,
  }
}
