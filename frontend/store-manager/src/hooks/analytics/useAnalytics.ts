import {
  useGetProductViewsLazyQuery,
  useGetStoreViewsLazyQuery,
} from '@/queries/generated/graphql'
import { useAuthState } from '@/state'

export const useAnalytics = () => {
  const [_getStoreViews, { loading, error, data }] = useGetStoreViewsLazyQuery()
  const [
    _getProductViews,
    {
      loading: productViewsLoading,
      error: productViewsError,
      data: productViewsData,
    },
  ] = useGetProductViewsLazyQuery()

  const getStoreViews = async (period: number) => {
    try {
      const res = await _getStoreViews({ variables: { period } })
      return res.data?.storeViews
    } catch (error) {
      console.error(error)
      return null
    }
  }

  const getProductViews = async (period: number) => {
    try {
      const res = await _getProductViews({ variables: { period } })
      return res.data?.productViews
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
    getProductViews,
    productViewsLoading,
    productViewsError,
    productViewsData,
  }
}
