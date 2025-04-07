import { useUpdateProductMutation } from "@/queries/generated/graphql";

export const useUpdateProduct = () => {
  const [_updateProduct, { data, loading, error }] = useUpdateProductMutation();

  const updateProduct = async ({
    id,
    name,
    shortDescription,
    description,
    price,
    isActive,
    imageURL,
    ctaEnabled,
    ctaText,
  }: {
    id: string;
    name?: string;
    shortDescription?: string;
    description?: string;
    price?: number;
    isActive?: boolean;
    imageURL?: string;
    ctaEnabled?: boolean;
    ctaText?: string;
  }) => {
    try {
      const response = await _updateProduct({
        variables: {
          id: id,
          name: name,
          description: description,
          shortDescription: shortDescription,
          price: price,
          isActive: isActive,
          imageUrl: imageURL,
          ctaEnabled: ctaEnabled,
          ctaText: ctaText,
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
