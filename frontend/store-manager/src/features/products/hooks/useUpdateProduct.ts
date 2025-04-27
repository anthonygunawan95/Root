import {
  ProductStatus,
  useUpdateProductMutation,
} from '@/queries/generated/graphql'

export const useUpdateProduct = () => {
  const [_updateProduct, { data, loading, error }] = useUpdateProductMutation()

  const updateProduct = async ({
    id,
    name,
    shortDescription,
    description,
    price,
    status,
    imageURL,
    ctaEnabled,
    ctaText,
  }: {
    id: string
    name?: string
    shortDescription?: string
    description?: string
    price?: number
    status?: ProductStatus
    imageURL?: string
    ctaEnabled?: boolean
    ctaText?: string
  }) => {
    try {
      const response = await _updateProduct({
        variables: {
          id,
          name,
          description,
          shortDescription,
          price,
          status,
          imageUrl: imageURL,
          ctaEnabled,
          ctaText,
        },
      })
      return response.data?.updateProduct
    } catch (e) {
      console.log('error response: ', e)
    }
  }

  return {
    updateProduct,
    updateProductData: data,
    updateProductLoading: loading,
    updateProductError: error,
  }
}
