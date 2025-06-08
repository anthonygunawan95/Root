import { useGetStoreViewsLazyQuery } from '@/queries/generated/graphql'
import { useAuthState } from '@/state'

export const useAnalytics = () => {
  const [_getStoreViews, { loading, error, data }] = useGetStoreViewsLazyQuery()

  const getStoreViews = async (period: number) => {
    try {
      const res = await _getStoreViews({ variables: { period } })
      return res.data?.storeViews
    } catch (error) {
      console.error(error)
      return null
    }
  }

  return {
    getStoreViews,
    loading,
    data,
    error,
  }
}
