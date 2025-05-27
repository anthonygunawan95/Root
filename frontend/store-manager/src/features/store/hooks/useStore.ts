import {
  ProductStatus,
  ProductType,
  useStoreDetailsQuery,
} from '@/queries/generated/graphql'
import { useAuthState } from '@/state'
import { useStoreState } from '@/state/useStoreState'
import { useEffect } from 'react'

export const useStore = () => {
  const { isAuthenticated, userID, setFirstName } = useAuthState()
  const { setStoreName, setAvatar, setExistState } = useStoreState()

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
      setStoreName(data.store_stores[0]?.name || '')
      setAvatar(data.store_stores[0]?.user.user_profiles[0]?.avatarURL || '')
      setFirstName(data.store_stores[0]?.user.fullName.split(' ')[0] || '')
      setExistState({
        calendar: data.store_stores[0]?.products.some(
          (product) =>
            product.type === ProductType.Calendar &&
            product.status === ProductStatus.Active
        ),
        qa: data.store_stores[0]?.products.some(
          (product) =>
            product.type === ProductType.Qa &&
            product.status === ProductStatus.Active
        ),
        tips: data.store_stores[0]?.products.some(
          (product) =>
            product.type === ProductType.Tips &&
            product.status === ProductStatus.Active
        ),
      })
    }
  }, [data])

  return {
    store: data?.store_stores[0] || null,
    storeLoading: !shouldFetch || loading,
    storeError: error,
    refetchStore: refetch,
  }
}
