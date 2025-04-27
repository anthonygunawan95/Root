import {
  CreateFundraisingCampaignInput,
  UpdateFundraisingCampaignInput,
  useCreateFundraisingCampaignMutation,
  useUpdateFundraisingCampaignMutation,
} from '@/queries/generated/graphql'

export const useFundraisingCampaigns = () => {
  const [_createFundraisingCampaign, { loading: createLoading }] =
    useCreateFundraisingCampaignMutation()
  const [_updateFundraisingCampaign, { loading: updateLoading }] =
    useUpdateFundraisingCampaignMutation()

  const createFundraisingCampaign = async (
    input: CreateFundraisingCampaignInput
  ) => {
    let resp
    try {
      resp = await _createFundraisingCampaign({ variables: { input } })
    } catch (error) {
      console.error(error)
    }
    return resp?.data?.createFundraisingCampaign
  }

  const updateFundraisingCampaign = async (
    input: UpdateFundraisingCampaignInput
  ) => {
    let resp
    try {
      resp = await _updateFundraisingCampaign({ variables: { input } })
    } catch (error) {
      console.error(error)
    }
    return resp?.data?.updateFundraisingCampaign
  }
  return {
    createFundraisingCampaign,
    createLoading,
    updateFundraisingCampaign,
    updateLoading,
  }
}
