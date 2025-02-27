// import { useStoreDetailsQuery } from "@/queries/generated/graphql";
import { useParams } from "react-router-dom";

export const useStore = () => {
  // const { data, loading, error, refetch } = useStoreDetailsQuery({
  //   variables: {
  //     slug: {
  //       _eq: "store-0",
  //     },
  //   },
  // });
  // const { data, loading, error } = useStoreQuery({
  //   variables: {
  //       slug: slug || "",
  //     },
  //     skip: !slug,
  //   });

  return {
    // store: data?.store_stores[0] || null,
    // storeLoading: loading,
    // storeError: error,
    // refetchStore: refetch,
  };
};
