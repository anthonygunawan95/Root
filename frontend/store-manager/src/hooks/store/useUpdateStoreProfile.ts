import {
  SocialLinkInputs,
  useUpdateStoreMutation,
} from "@/queries/generated/graphql";

export const useUpdateStoreProfile = () => {
  const [_updateStore, { data, loading, error }] = useUpdateStoreMutation();

  const updateStore = async ({
    storeID,
    description,
    imageUrl,
    isActive,
    name,
    slug,
    socials,
  }: {
    storeID: string;
    description?: string;
    imageUrl?: string;
    isActive?: boolean;
    name?: string;
    slug?: string;
    socials?: SocialLinkInputs;
  }) => {
    try {
      const response = await _updateStore({
        variables: {
          storeId: storeID,
          description: description,
          imageUrl: imageUrl,
          isActive: isActive,
          name: name,
          slug: slug,
          socials: socials,
        },
      });

      return response.data?.updateStore;
    } catch (e) {
      console.error("update store error: ", e);
      return false;
    }
  };

  return {
    updateStore,
    updateStoreData: data,
    updateStoreLoading: loading,
    updateStoreError: error,
  };
};
