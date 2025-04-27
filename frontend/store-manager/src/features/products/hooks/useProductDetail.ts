import { useGetProductQuery } from '@/queries/generated/graphql'

export const useProductDetail = (productId: string) => {
  const { data, loading, error } = useGetProductQuery({
    variables: {
      id: productId,
    },
    skip: !productId,
  })

  return {
    product: data?.store_products[0] || null,
    productLoading: loading,
    productError: error,
  }
}
