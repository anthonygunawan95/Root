// import { useStoreDetailsQuery } from "@/queries/generated/graphql";
import { useStoreDetailsQuery } from '@/queries/generated/graphql'
import { useAuthState, useStoreState } from '@/state'
import { useEffect } from 'react'

export const useStore = () => {
  const { isAuthenticated, userID } = useAuthState()
  const { setStoreID, setProducts } = useStoreState()

  const shouldFetch = isAuthenticated && userID !== null
  const { data, loading, error, refetch } = useStoreDetailsQuery({
    variables: {
      creatorID: {
        _eq: userID,
      },
    },
    skip: !shouldFetch,
    fetchPolicy: 'network-only',
  })

  // const { data, loading, error } = useStoreQuery({
  //   variables: {
  //       slug: slug || "",
  //     },
  //     skip: !slug,
  //   });

  const handleRefetchStore = () => {
    refetch()
  }

  useEffect(() => {
    if (data) {
      setStoreID(data.store_stores[0]?.ID || null)
      setProducts(data.store_stores[0]?.products || [])
      localStorage.setItem('storeID', data.store_stores[0]?.ID || '') //todo: remove
    }
  }, [data])

  return {
    store: data?.store_stores[0] || null,
    storeLoading: !shouldFetch || loading,
    storeError: error,
    refetchStore: handleRefetchStore,
  }
}
