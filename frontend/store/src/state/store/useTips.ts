import {
  CreateTipInput,
  useCreateTipMutation,
} from "@/queries/generated/graphql";

export const useTips = () => {
  const [createTip, { loading }] = useCreateTipMutation();

  const handleCreateTip = async (input: CreateTipInput) => {
    try {
      const { data } = await createTip({ variables: { input } });
      return data?.createTip;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  return { createTip: handleCreateTip, loading };
};
