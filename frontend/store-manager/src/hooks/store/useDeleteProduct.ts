import { useDeleteProductMutation } from "@/queries/generated/graphql";

export const useDeleteProduct = () => {
  const [_deleteProduct, { data, loading, error }] = useDeleteProductMutation();

  const deleteProduct = async (ID: string) => {
    try {
      const response = await _deleteProduct({
        variables: {
          id: ID,
        },
      });

      return response.data?.deleteProduct;
    } catch (e) {
      console.log("error: ", e);
      return false;
    }
  };

  return {
    deleteProduct,
    deleteProductData: data,
    deleteProductLoading: loading,
    deleteProductError: error,
  };
};
