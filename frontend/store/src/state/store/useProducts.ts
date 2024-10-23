import { useProductsQuery } from "@/queries/generated/graphql";
import { useParams } from "react-router-dom";

export const useProducts = () => {
  const { storeID } = useParams();
  const { data, loading, error } = useProductsQuery({
    variables: {
      storeID: storeID || "",
    },
    skip: !storeID,
  });
  return {
    products: data?.products || [],
    loading,
    error,
  };
};
