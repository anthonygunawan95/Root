import { useCreatorAnalyticsLazyQuery } from "@/queries/generated/graphql";
import { useAuthState } from "@/state";

export const useAnalytics = () => {
  const [_getCreatorAnalytics, { loading, error, data }] =
    useCreatorAnalyticsLazyQuery();

  const getCreatorAnalytics = async () => {
    try {
      const res = await _getCreatorAnalytics();
      return res.data?.creatorAnalytics;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  return {
    getCreatorAnalytics,
    loading,
    data,
    error,
  };
};
