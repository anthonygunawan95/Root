import {
  CreateFundraisingCampaignInput,
  CreateProductInput,
  UpdateFundraisingCampaignInput,
  UpdateProductInput,
  useCreateFundraisingProductMutation,
  useUpdateFundraisingProductMutation,
} from '@/queries/generated/graphql'

export const useFundraisingCampaigns = () => {
  const [_createFundraisingProduct] = useCreateFundraisingProductMutation()
  const [_updateFundraisingProduct] = useUpdateFundraisingProductMutation()

  const createFundraisingProduct = async ({
    productInput,
    fundraisingInput,
  }: {
    productInput: CreateProductInput
    fundraisingInput: CreateFundraisingCampaignInput
  }) => {
    try {
      const response = await _createFundraisingProduct({
        variables: {
          productInput,
          fundraisingInput,
        },
      })
      return response.data?.createFundraisingProduct
    } catch (e) {
      console.log('create product error: ', e)
    }
  }

  const updateFundraisingProduct = async ({
    productInput,
    fundraisingInput,
  }: {
    productInput: UpdateProductInput
    fundraisingInput: UpdateFundraisingCampaignInput
  }) => {
    try {
      const response = await _updateFundraisingProduct({
        variables: {
          productInput,
          fundraisingInput,
        },
      })
      return response.data?.updateFundraisingProduct
    } catch (e) {
      console.log('create product error: ', e)
    }
  }

  return {
    createFundraisingProduct,
    updateFundraisingProduct,
  }
}
