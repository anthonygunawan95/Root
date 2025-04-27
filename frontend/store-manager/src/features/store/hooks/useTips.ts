import { useGetProductWithTipsLazyQuery } from "@/queries/generated/graphql";

export const useTips = () => {
  const [_getProductWithTips, { loading, error, data }] =
    useGetProductWithTipsLazyQuery();

  const getTips = async () => {
    try {
      const response = await _getProductWithTips();
      return response.data?.creatorTips;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  return { getTips, loading, error, data };
};
