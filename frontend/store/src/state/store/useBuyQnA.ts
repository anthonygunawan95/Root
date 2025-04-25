import { useBuyQnAMutation, BuyQnAInput } from "@/queries/generated/graphql";
import { useStoreState } from "./useStoreState";

export const useBuyQnA = () => {
  const [_buyQnA, { data, loading, error }] = useBuyQnAMutation();

  const buyQnA = async ({
    email,
    productID,
    question,
  }: {
    email: string;
    productID: string;
    question: string;
  }) => {
    try {
      const resp = await _buyQnA({
        variables: {
          input: {
            userEmail: email,
            productID: productID,
            questionText: question,
          },
        },
      });
      const success = resp.data?.buyQnA;
      if (success) {
        return true;
      }

      return false;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  return {
    buyQnA,
    data,
    loading,
    error,
  };
};
