import { useUpdateProductMutation } from "@/queries/generated/graphql";

export const useUpdateProduct = () => {
  const [_updateProduct, { data, loading, error }] = useUpdateProductMutation();

  const updateProduct = async ({
    id,
    name,
    description,
    price,
    isActive,
    imageURL,
  }: {
    id: string;
    name?: string;
    description?: string;
    price?: number;
    isActive?: boolean;
    imageURL?: string;
  }) => {
    try {
      const response = await _updateProduct({
        variables: {
          id: id,
          name: name,
          description: description,
          price: price,
          isActive: isActive,
          imageUrl: imageURL,
        },
      });
      const success = response.data?.updateProduct;
      return success;
    } catch (e) {
      console.log("error response: ", e);
      return false;
    }
  };

  return {
    updateProduct,
    updateProductData: data,
    updateProductLoading: loading,
    updateProductError: error,
  };
};
