import {
  CreateTipInput,
  useCreateTipMutation,
} from "@/queries/generated/graphql";
import { useToast } from "@setia/ui";

export const useTips = () => {
  const [createTip, { loading }] = useCreateTipMutation();
  const { toast } = useToast();

  const handleCreateTip = async (input: CreateTipInput) => {
    try {
      const { data } = await createTip({ variables: { input } });
      toast({
        title: "Tip",
        description: "Successfully sent your tip!",
        variant: 'success',
      })
      return data?.createTip;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  return { createTip: handleCreateTip, loading };
};
