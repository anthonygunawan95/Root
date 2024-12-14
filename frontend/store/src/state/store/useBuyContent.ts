import { useBuyContentMutation } from "@/queries/generated/graphql";

export const useBuyContent = () => {
  const [_buyContent, { data, loading, error }] = useBuyContentMutation();

  const buyContent = async ({
    productID,
    email,
  }: {
    productID: string;
    email: string;
  }) => {
    console.log("buyContent: ", productID);
    try {
      const resp = await _buyContent({
        variables: {
          productId: productID,
          email: email,
        },
      });
      const success = resp.data?.buyContent;
      if (success) {
        return true;
      }
    } catch (e: any) {
      console.log("error: ", e);
      if (e.message === "calendar is not available") {
        alert(
          "This time slot is no longer available. Please choose another one."
        );
      }
    }
    return false;
  };

  return {
    buyContent: buyContent,
    buyContentData: data,
    buyContentLoading: loading,
    buyContentError: error,
  };
};
