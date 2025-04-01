import {
  CreateFundraisingContributionInput,
  useCreateFundraisingContributionMutation,
} from "@/queries/generated/graphql";
import { useToast } from "@setia/ui";

export const useFundraisingContributions = () => {
  const [createFundraisingContribution, { data, loading, error }] =
    useCreateFundraisingContributionMutation();
  const { toast} = useToast();

  const createContribution = async (
    input: CreateFundraisingContributionInput
  ) => {
    const { data } = await createFundraisingContribution({
      variables: { input },
    });
    toast({
      title: "Fundraising",
      description: "Successfully sent your fund!",
      variant: 'success',
    })
    return data?.createFundraisingContribution;
  };

  return { createContribution, data, loading, error };
};
