import {
  ProductStatus,
  ProductType,
  useCreateProductMutation,
} from '@/queries/generated/graphql'

export const useCreateProduct = () => {
  const [_createProduct, { data, loading, error }] = useCreateProductMutation()

  const createProduct = async ({
    name,
    storeID,
    shortDescription,
    description,
    price,
    discount,
    type,
    metadata,
    status,
    imageURL,
    ctaText,
    ctaEnabled,
    index,
  }: {
    name: string
    storeID: string
    shortDescription?: string
    description?: string
    price: number
    discount: number
    type: ProductType
    metadata?: any
    status: ProductStatus
    imageURL?: string
    ctaText?: string
    ctaEnabled?: boolean
    index: number
  }) => {
    try {
      const response = await _createProduct({
        variables: {
          input: {
            name,
            storeID,
            description,
            shortDescription,
            price,
            discount,
            metadata,
            status,
            imageURL,
            ctaText,
            ctaEnabled,
            index,
            type,
          },
        },
      })
      return response.data?.createProduct
    } catch (e) {
      console.log('create product error: ', e)
    }
  }

  return {
    createProduct,
    createProductData: data,
    createProductLoading: loading,
    createProductError: error,
  }
}
