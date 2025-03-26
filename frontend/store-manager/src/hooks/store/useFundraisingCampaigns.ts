import {
  CreateFundraisingCampaignInput,
  UpdateFundraisingCampaignInput,
  useCreateFundraisingCampaignMutation,
  useUpdateFundraisingCampaignMutation,
} from "@/queries/generated/graphql";

export const useFundraisingCampaigns = () => {
  const [_createFundraisingCampaign, { loading: createLoading }] =
    useCreateFundraisingCampaignMutation();
  const [_updateFundraisingCampaign, { loading: updateLoading }] =
    useUpdateFundraisingCampaignMutation();

  const createFundraisingCampaign = async (
    input: CreateFundraisingCampaignInput
  ) => {
    const resp = await _createFundraisingCampaign({ variables: { input } });
    if (resp.errors) {
      throw new Error(resp.errors[0].message);
    }
    return resp.data?.createFundraisingCampaign;
  };

  const updateFundraisingCampaign = async (
    input: UpdateFundraisingCampaignInput
  ) => {
    const resp = await _updateFundraisingCampaign({ variables: { input } });
    if (resp.errors) {
      throw new Error(resp.errors[0].message);
    }
    return resp.data?.updateFundraisingCampaign;
  };
  return {
    createFundraisingCampaign,
    createLoading,
    updateFundraisingCampaign,
    updateLoading,
  };
};
