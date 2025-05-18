import { useStoreDetailsQuery } from '@/queries/generated/graphql'
import { useAuthState } from '@/state'
import { useEffect } from 'react'

export const useStore = () => {
  const { isAuthenticated, userID, setFirstName } = useAuthState()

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

  useEffect(() => {
    if (data) {
      localStorage.setItem('storeID', data.store_stores[0]?.ID || '') //todo: remove
      setFirstName(data.store_stores[0]?.user.fullName.split(' ')[0])
    }
  }, [data])

  return {
    store: data?.store_stores[0] || null,
    storeLoading: !shouldFetch || loading,
    storeError: error,
    refetchStore: refetch,
  }
}
