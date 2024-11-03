import {
  ProductType,
  useCreateProductMutation,
} from "@/queries/generated/graphql";

export const useCreateProduct = () => {
  const [_createProduct, { data, loading, error }] = useCreateProductMutation();

  const createProduct = async ({
    name,
    storeID,
    description,
    price,
    type,
    metadata,
    isActive,
    imageURL,
    ctaText,
    ctaEnabled,
    index,
  }: {
    name: string;
    storeID: string;
    description?: string;
    price: number;
    type: ProductType;
    metadata?: any;
    isActive: boolean;
    imageURL?: string;
    ctaText?: string;
    ctaEnabled?: boolean;
    index: number;
  }) => {
    try {
      const response = await _createProduct({
        variables: {
          name: name,
          storeId: storeID,
          description: description,
          price: price,
          metadata: metadata,
          isActive: isActive,
          imageUrl: imageURL,
          ctaText: ctaText,
          ctaEnabled: ctaEnabled,
          index: index,
          type: type,
        },
      });
      return response.data?.createProduct;
    } catch (e) {
      console.log("create product error: ", e);
      return false;
    }
  };

  return {
    createProduct,
    createProductData: data,
    createProductLoading: loading,
    createProductError: error,
  };
};
