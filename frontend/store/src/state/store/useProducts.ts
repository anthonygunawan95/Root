import { useProductsQuery } from "@/queries/generated/graphql";
import { useParams } from "react-router-dom";

export const useProducts = () => {
  const { slug } = useParams();
  const { data, loading, error } = useProductsQuery({
    variables: {
      slug: slug || "",
    },
    skip: !slug,
  });
  return {
    products: data?.products || [],
    productsLoading: loading,
    productsError: error,
  };
};
