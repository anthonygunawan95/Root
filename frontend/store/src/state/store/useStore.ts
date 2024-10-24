import {
  useStoreDetailsQuery,
  useStoreQuery,
} from "@/queries/generated/graphql";
import { useParams } from "react-router-dom";

export const useStore = () => {
  const { slug } = useParams();
  const { data, loading, error } = useStoreDetailsQuery({
    variables: {
      slug: {
        _eq: slug || "",
      },
    },
    skip: !slug,
  });
  // const { data, loading, error } = useStoreQuery({
  //   variables: {
  //       slug: slug || "",
  //     },
  //     skip: !slug,
  //   });

  return {
    store: data?.store_stores[0] || null,
    storeLoading: loading,
    storeError: error,
  };
};
