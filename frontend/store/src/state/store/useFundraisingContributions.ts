import {
  CreateFundraisingContributionInput,
  useCreateFundraisingContributionMutation,
} from "@/queries/generated/graphql";

export const useFundraisingContributions = () => {
  const [createFundraisingContribution, { data, loading, error }] =
    useCreateFundraisingContributionMutation();

  const createContribution = async (
    input: CreateFundraisingContributionInput
  ) => {
    const { data } = await createFundraisingContribution({
      variables: { input },
    });
    return data?.createFundraisingContribution;
  };

  return { createContribution, data, loading, error };
};
