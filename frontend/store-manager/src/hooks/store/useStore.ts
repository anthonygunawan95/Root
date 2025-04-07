// import { useStoreDetailsQuery } from "@/queries/generated/graphql";
import { useStoreDetailsQuery } from "@/queries/generated/graphql";
import { useAuthState } from "@/state";
import { useParams } from "react-router-dom";

export const useStore = () => {
  const { isAuthenticated, userID } = useAuthState();
  const { data, loading, error, refetch } = useStoreDetailsQuery({
    variables: {
      creatorID: {
        _eq: userID,
      },
    },
    skip: !isAuthenticated || userID === null,
    fetchPolicy: "network-only",
  });
  // const { data, loading, error } = useStoreQuery({
  //   variables: {
  //       slug: slug || "",
  //     },
  //     skip: !slug,
  //   });

  const handleRefetchStore = () => {
    refetch();
  };

  return {
    store: data?.store_stores[0] || null,
    storeLoading: loading,
    storeError: error,
    refetchStore: handleRefetchStore,
  };
};
