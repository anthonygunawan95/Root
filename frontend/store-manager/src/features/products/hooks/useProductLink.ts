import {
  CreateLinkInput,
  CreateProductInput,
  UpdateLinkInput,
  UpdateProductInput,
  useCreateLinkProductMutation,
  useUpdateLinkProductMutation,
} from '@/queries/generated/graphql'

export const useProductLink = () => {
  const [_createLinkProduct] = useCreateLinkProductMutation()
  const [_updateLinkProduct] = useUpdateLinkProductMutation()

  const createLinkProduct = async ({
    productInput,
    linkInput,
  }: {
    productInput: CreateProductInput
    linkInput: CreateLinkInput
  }) => {
    try {
      const response = await _createLinkProduct({
        variables: {
          productInput,
          linkInput,
        },
      })
      return response.data?.createLinkProduct
    } catch (e) {
      console.log('create product error: ', e)
    }
  }

  const updateLinkProduct = async ({
    productInput,
    linkInput,
  }: {
    productInput: UpdateProductInput
    linkInput: UpdateLinkInput
  }) => {
    try {
      const response = await _updateLinkProduct({
        variables: {
          productInput,
          linkInput,
        },
      })
      return response.data?.updateLinkProduct
    } catch (e) {
      console.log('create product error: ', e)
    }
  }

  return {
    createLinkProduct,
    updateLinkProduct,
  }
}
