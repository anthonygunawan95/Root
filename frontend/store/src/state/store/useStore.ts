import {
  Store_Stores,
  useStoreDetailsQuery,
  // useStoreQuery,
} from '@/queries/generated/graphql'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useSetAtom } from 'jotai'
import { storeAtom } from '.'

export const useStore = () => {
  const { slug } = useParams()
  const setStore = useSetAtom(storeAtom)
  const { data, loading, error } = useStoreDetailsQuery({
    variables: {
      slug: {
        _eq: slug || '',
      },
    },
    skip: !slug,
  })

  useEffect(() => {
    if (data?.store_stores[0]) {
      setStore(data.store_stores[0] as Store_Stores)
    }
  }, [data])

  return {
    store: data?.store_stores[0] || null,
    storeLoading: loading,
    storeError: error,
  }
}
